import type { NextConfig } from "next";
import NodePolyfillPlugin from "node-polyfill-webpack-plugin";

const nextConfig: NextConfig = {
  /* config options here */
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Add Node.js polyfills for client-side
      config.plugins.push(new NodePolyfillPlugin());

      // Configure fallbacks for Node.js modules
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        crypto: false,
        stream: require.resolve('stream-browserify'),
        url: require.resolve('url/'),
        zlib: false,
        http: false,
        https: false,
        assert: false,
        os: false,
        path: require.resolve('path-browserify'),
        buffer: require.resolve('buffer'),
        process: require.resolve('process/browser'),
      };
    }
    return config;
  }
};

export default nextConfig;
