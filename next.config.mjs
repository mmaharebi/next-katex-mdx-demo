import createMDX from '@next/mdx';

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  webpack: (config) => {
    // Find the MDX loader and update its options
    config.module.rules.forEach((rule) => {
      if (rule.oneOf) {
        rule.oneOf.forEach((oneOfRule) => {
          if (
            oneOfRule.use &&
            Array.isArray(oneOfRule.use) &&
            oneOfRule.use.some((loader) => 
              typeof loader === 'object' && 
              loader.loader && 
              loader.loader.includes('mdx-js-loader')
            )
          ) {
            oneOfRule.use.forEach((loader) => {
              if (
                typeof loader === 'object' &&
                loader.loader &&
                loader.loader.includes('mdx-js-loader')
              ) {
                loader.options = {
                  ...loader.options,
                  providerImportSource: '@mdx-js/react',
                };
              }
            });
          }
        });
      }
    });
    return config;
  },
};

const withMDX = createMDX({});

export default withMDX(nextConfig);
