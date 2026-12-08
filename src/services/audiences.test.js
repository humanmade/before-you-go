import { getAudiences } from '@altis/analytics';

import { getMatchingAudience } from './audiences';

jest.mock( '@altis/analytics', () => ( { getAudiences: jest.fn() } ), { virtual: true } );

const pages = [
	{
		audience: 'a',
		permalink: '/page-a/',
	},
	{
		audience: 'b',
		permalink: '/page-b/',
	},
	{
		audience: 'c',
		permalink: '/page-c/',
	},
];

describe( 'getMatchingAudience', () => {
	it( 'returns the permalink of the page matching a user audience', () => {
		getAudiences.mockReturnValue( [ 'b' ] );

		expect( getMatchingAudience( pages ) ).toBe( '/page-b/' );
	} );

	it( 'returns false when no audience matches', () => {
		getAudiences.mockReturnValue( [ 'x' ] );

		expect( getMatchingAudience( pages ) ).toBe( false );
	} );

	it( 'returns the first page in the list when several audiences match', () => {
		getAudiences.mockReturnValue( [ 'c', 'b' ] );

		expect( getMatchingAudience( pages ) ).toBe( '/page-b/' );
	} );
} );
