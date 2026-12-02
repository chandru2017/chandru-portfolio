export interface Experience {
    company: string;
    location: string;
    role: string;
    start: string;
    end: string;
    logo: string;
    description: string;
    responsibilities: readonly string[];
    achievements?: readonly string[];
    tech?: readonly string[];
}
