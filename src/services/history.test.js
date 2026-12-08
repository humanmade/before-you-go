const CURRENT_URL = 'https://example.org/article/';
const BYG_URL = 'https://example.org/before-you-go/';
const STORAGE_KEY = 'beforeYouGo';

/**
 * Stub the browser globals history.js reads at load time, then load it.
 *
 * Jest runs in the node environment, so `window` is replaced wholesale.
 *
 * @param {Object}  options         Initial browser state.
 * @param {Object}  options.state   Value of `history.state`.
 * @param {boolean} options.visited Whether the session key is already stored.
 * @return {Object} The `injectPage` function and the stubbed `window`.
 */
const loadHistory = ( { state = null, visited = false } = {} ) => {
	global.window = {
		location: {
			href: CURRENT_URL,
			reload: jest.fn(),
		},
		history: {
			state,
			replaceState: jest.fn(),
			pushState: jest.fn(),
		},
		sessionStorage: {
			getItem: jest.fn( () => ( visited ? BYG_URL : null ) ),
			setItem: jest.fn(),
		},
		addEventListener: jest.fn(),
		scrollTo: jest.fn(),
	};

	let injectPage;
	jest.isolateModules( () => {
		( { injectPage } = require( './history' ) );
	} );

	return {
		injectPage,
		win: global.window,
	};
};

beforeEach( () => {
	jest.useFakeTimers();
} );

afterEach( () => {
	jest.useRealTimers();
	delete global.window;
} );

describe( 'injectPage', () => {
	it( 'injects the BYG page on the first visit', () => {
		const { injectPage, win } = loadHistory();

		injectPage( { any: 'data' }, BYG_URL );

		expect( win.sessionStorage.setItem ).toHaveBeenCalledWith( STORAGE_KEY, BYG_URL );
		expect( win.history.replaceState ).toHaveBeenCalledTimes( 1 );
		expect( win.history.replaceState ).toHaveBeenCalledWith( { isBackPage: true }, '', BYG_URL );
		expect( win.history.pushState ).toHaveBeenCalledTimes( 1 );
		expect( win.history.pushState ).toHaveBeenCalledWith( { isForwardPage: true }, '', CURRENT_URL );
		expect( win.history.replaceState.mock.invocationCallOrder[ 0 ] )
			.toBeLessThan( win.history.pushState.mock.invocationCallOrder[ 0 ] );
		expect( win.addEventListener ).toHaveBeenCalledWith( 'popstate', expect.any( Function ) );
	} );

	it( 'changes no history when the session key is already set', () => {
		const { injectPage, win } = loadHistory( { visited: true } );

		injectPage( {}, BYG_URL );

		expect( win.sessionStorage.setItem ).not.toHaveBeenCalled();
		expect( win.history.replaceState ).not.toHaveBeenCalled();
		expect( win.history.pushState ).not.toHaveBeenCalled();
		expect( win.addEventListener ).not.toHaveBeenCalled();
	} );

	it( 'clears the injected state and reloads on the forward page', () => {
		const { injectPage, win } = loadHistory( {
			state: { isForwardPage: true },
			visited: true,
		} );

		injectPage( {}, BYG_URL );

		expect( win.history.replaceState ).toHaveBeenCalledTimes( 1 );
		expect( win.history.replaceState ).toHaveBeenCalledWith( {}, '', CURRENT_URL );
		expect( win.location.reload ).toHaveBeenCalledTimes( 1 );
		expect( win.history.pushState ).not.toHaveBeenCalled();
		expect( win.addEventListener ).not.toHaveBeenCalled();
	} );
} );

describe( 'popstate handler', () => {
	/**
	 *
	 * @param win
	 */
	/**
	 * Get the popstate listener registered by injectPage.
	 *
	 * @param {Object} win Stubbed window.
	 * @return {(event: Object) => void} The listener.
	 */
	const getHandler = ( win ) => win.addEventListener.mock.calls[ 0 ][ 1 ];

	it.each( [
		[ 'back', { isBackPage: true } ],
		[ 'forward', { isForwardPage: true } ],
	] )( 'reloads after a timer on a %s page state', ( name, state ) => {
		const { injectPage, win } = loadHistory();
		injectPage( {}, BYG_URL );
		win.history.replaceState.mockClear();

		getHandler( win )( { state } );

		expect( win.location.reload ).not.toHaveBeenCalled();

		jest.runAllTimers();

		expect( win.location.reload ).toHaveBeenCalledTimes( 1 );
		expect( win.scrollTo ).toHaveBeenCalledWith( 0, 0 );
		expect( win.history.replaceState ).toHaveBeenCalledWith( {}, '', CURRENT_URL );
	} );

	it( 'does nothing on an unrelated state', () => {
		const { injectPage, win } = loadHistory();
		injectPage( {}, BYG_URL );
		win.history.replaceState.mockClear();

		getHandler( win )( { state: { other: true } } );
		jest.runAllTimers();

		expect( win.location.reload ).not.toHaveBeenCalled();
		expect( win.scrollTo ).not.toHaveBeenCalled();
		expect( win.history.replaceState ).not.toHaveBeenCalled();
	} );
} );
