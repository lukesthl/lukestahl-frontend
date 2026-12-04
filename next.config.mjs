import bundleAnalyzer from "@next/bundle-analyzer";
import withPlugins from "next-compose-plugins";

const withBundleAnalyzer = bundleAnalyzer({
	enabled: process.env.ANALYZE === "true",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
	experimental: {
		// typedRoutes: true,
		mdxRs: true,
		nextScriptWorkers: true,
		optimizeCss: true,
	},
	images: {
		qualities: [30, 40, 75],
		// project markdown sizes images with ?width=&height= query params
		localPatterns: [{ pathname: "/**" }],
		remotePatterns: [
			{
				hostname: "lukesthl.github.io",
				protocol: "https",
			},
		],
	},
	staticPageGenerationTimeout: 1000,
	// public/ is served by the CDN; services read it only at build time, but the
	// tracer would otherwise bundle all photos (~300 MB) into every function
	outputFileTracingExcludes: {
		"*": ["public/**/*"],
	},
	productionBrowserSourceMaps: process.env.ANALYZE === "true",
	async redirects() {
		return [
			{
				source: "/atom",
				destination: "/feed.xml",
				permanent: true,
			},
			{
				source: "/feed",
				destination: "/feed.xml",
				permanent: true,
			},
			{
				source: "/rss",
				destination: "/feed.xml",
				permanent: true,
			},
		];
	},
	headers() {
		return [
			{
				source: "/(.*)",
				headers: securityHeaders,
			},
		];
	},
	transpilePackages: ["next-mdx-remote"], // https://github.com/hashicorp/next-mdx-remote/issues/488
};

const ContentSecurityPolicy = `
    default-src 'self' vercel.live;
    script-src 'self' 'unsafe-eval' 'unsafe-inline' cdn.vercel-insights.com vercel.live an.lukestahl.de;
    style-src 'self' 'unsafe-inline';
    img-src * blob: data:;
    media-src *;
    connect-src *;
    font-src 'self';
`;

const securityHeaders = [
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
	{
		key: "Content-Security-Policy",
		value: ContentSecurityPolicy.replace(/\n/g, ""),
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
	{
		key: "Referrer-Policy",
		value: "origin-when-cross-origin",
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
	{
		key: "X-Frame-Options",
		value: "DENY",
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
	{
		key: "X-DNS-Prefetch-Control",
		value: "on",
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
	{
		key: "Strict-Transport-Security",
		value: "max-age=31536000; includeSubDomains; preload",
	},
	// https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
	{
		key: "Permissions-Policy",
		value: "camera=(), microphone=(), geolocation=()",
	},
];

export default withPlugins([withBundleAnalyzer], nextConfig);
