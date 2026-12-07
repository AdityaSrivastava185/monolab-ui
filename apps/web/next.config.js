import { createMDX as createFumadocsMDX } from 'fumadocs-mdx/next';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
    /* apps/web is its own git repo, so Turbopack infers it as the workspace
       root and can't see the monorepo's hoisted node_modules — pin the root
       to the monorepo root. */
    turbopack: {
        root: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'),
    },
    pageExtensions: ['js', 'jsx', 'ts', 'tsx'],
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: 'i.pinimg.com',
            },
        ],
    },
};

const withFumadocsMDX = createFumadocsMDX();

export default withFumadocsMDX(nextConfig);