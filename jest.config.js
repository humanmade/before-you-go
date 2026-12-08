module.exports = {
	preset: '@wordpress/jest-preset-default',
	// jest-environment-jsdom is not installed; tests stub `window` by hand.
	testEnvironment: 'node',
	transform: {
		'\\.[jt]sx?$': [
			'babel-jest',
			{ presets: [ require.resolve( '@wordpress/babel-preset-default' ) ] },
		],
	},
};
