import { MetadataRoute } from 'next';

const siteUrl = 'https://chandrasekaran.dev';

const sitemap = (): MetadataRoute.Sitemap => {
    return [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: 'monthly',
            priority: 1,
        },
    ];
};

export default sitemap;
