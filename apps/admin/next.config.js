// This file sets a custom webpack configuration to use your Next.js app
// with Sentry.
// https://nextjs.org/docs/api-reference/next.config.js/introduction
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

/* eslint-disable @typescript-eslint/no-var-requires */
const withTM = require('next-transpile-modules')(['shared-ui', 'shared-utils']);

// const { withSentryConfig } = require('@sentry/nextjs');

const moduleExports = withTM({
	trailingSlash: true,
	// might solve caching issues
	generateEtags: false,
	headers: () => [
		{
			source: '/:path*',
			headers: [
				{
					key: 'Cache-Control',
					value: 'no-store'
				}
			]
		}
	]
});

// const sentryWebpackPluginOptions = {
// 	// Additional config options for the Sentry Webpack plugin. Keep in mind that
// 	// the following options are set automatically, and overriding them is not
// 	// recommended:
// 	//   release, url, org, project, authToken, configFile, stripPrefix,
// 	//   urlPrefix, include, ignore

// 	silent: false, // Suppresses all logs
// 	// For all available options, see:
// 	// https://github.com/getsentry/sentry-webpack-plugin#options.
// };

// Make sure adding Sentry options is the last code to run before exporting, to
// ensure that your source maps include changes from all other Webpack plugins
// withSentryConfig(moduleExports, sentryWebpackPluginOptions);

module.exports = moduleExports;
