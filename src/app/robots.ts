import { MetadataRoute } from 'next';

const siteUrl = 'https://chandrasekaran.dev';

const robots = (): MetadataRoute.Robots => {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
        },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
};

export default robots;
