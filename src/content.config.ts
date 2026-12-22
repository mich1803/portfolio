import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const publications = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
    schema: z.object({
        title: z.string(),
        author: z.string().optional(),
        date: z.string().optional(),
        journal: z.string().optional(),
        doi: z.string().optional(),
        pages: z.string().optional(),
        external_url: z.string().optional(),
        video_embed_url: z.string().url().optional(),
        image: z.string().optional(),
        description: z.string().optional(),
        abstract: z.string().optional(),
        tags: z.array(z.string()).optional(),
        visible: z.boolean().default(true),
        type: z.union([z.literal(false), z.string()]).optional(),
        publication_key: z.string().optional(),
        scholar_id: z.string().optional(),
        cited_by: z.number().int().nonnegative().optional(),
        source: z.string().optional(),
        language: z.enum(["en", "it"]).default("en"),
        translation_status: z.enum(["original", "ai", "human"]).default("original"),
        translation_of: z.string().optional(),
    }),
});

const posts = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        description: z.string().optional(),
        featured_description: z.string().optional(),
        author: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        image: z.string().optional(),
        language: z.enum(["en", "it"]).default("en"),
        translation_status: z.enum(["original", "ai", "human"]).default("original"),
        translation_of: z.string().optional(),
    }),
});

const bio = defineCollection({
    loader: glob({ pattern: "bio*.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        avatar: z.string(),
        avatarDark: z.string().optional(),
        shortBio: z.string().optional(),
        institution: z.string().optional(),
        location: z.string().optional(),
        language: z.enum(["en", "it"]).default("en"),
        translation_status: z.enum(["original", "ai", "human"]).default("original"),
        translation_of: z.string().optional(),
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string(),
        date: z.string().optional(),
        author: z.string().optional(),
        institution: z.string().optional(),
        description: z.string().optional(),
        featured_description: z.string().optional(),
        tags: z.array(z.string()).optional(),
        external_url: z.string().optional(),
        title_url: z.string().url().optional(),
        demo_url: z.string().url().optional(),
        image: z.string().optional(),
        language: z.enum(["en", "it"]).default("en"),
        translation_status: z.enum(["original", "ai", "human"]).default("original"),
        translation_of: z.string().optional(),
    }),
});

const cv = defineCollection({
    loader: glob({ pattern: "cv*.md", base: "./src/content" }),
    schema: z.object({
        name: z.string(),
        title: z.string(),
        experience: z.array(z.object({
            role: z.string(),
            institution: z.string(),
            period: z.string(),
            description: z.string(),
        })).optional(),
        education: z.array(z.object({
            degree: z.string(),
            institution: z.string(),
            period: z.string(),
            thesis: z.string().optional(),
            thesis_url: z.string().url().optional(),
            description: z.string().optional(),
        })).optional(),
        activities: z.array(z.object({
            title: z.string(),
            description: z.string(),
            links: z.array(z.object({
                collection: z.enum(["publications", "posts", "projects"]).optional(),
                id: z.string().optional(),
                href: z.string().url().optional(),
                preview_title: z.string().optional(),
                preview_description: z.string().optional(),
            })).optional(),
        })).optional(),
        skills: z.array(z.object({
            category: z.string(),
            items: z.string(),
        })).optional(),
        languages: z.array(z.object({
            language: z.string(),
            proficiency: z.string(),
        })).optional(),
        hobbies: z.string().optional(),
        language: z.enum(["en", "it"]).default("en"),
        translation_status: z.enum(["original", "ai", "human"]).default("original"),
        translation_of: z.string().optional(),
    }),
});

export const collections = {
    'publications': publications,
    'posts': posts,
    'bio': bio,
    'projects': projects,
    'cv': cv,
};
