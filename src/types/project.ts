export interface Project {
    slug: string;
    title: string;
    type: 'Internal' | 'Client';
    role: string;
    url: string;
    description?: string;
    tech: readonly string[];
    image?: string;
    featured: boolean;
}
