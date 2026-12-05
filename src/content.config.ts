import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

const projectsCollection = defineCollection({
    loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
    schema: ({ image }) =>
        z.object({
            title: z.string(),
            description: z.string(),
            tags: z.array(z.string()).optional(), // Optional for localized files (inherits from EN)
            image: image().optional(),
            // Muted loop in public/ (e.g. "/media/projects/x.mp4"), 2:1 like the
            // image, which stays as its poster. Plays while the card is on screen.
            video: z
                .string()
                .regex(/^\/media\/projects\/[\w-]+\.mp4$/)
                .optional(),
            link: z.string().url().optional(), // Source code or main site
            demo: z.string().url().optional(), // Running app, shown as "Live demo"
            date: z.date().optional(), // Optional for localized files (inherits from EN)
            featured: z.boolean().default(false),
            inProgress: z.boolean().default(false).optional(),
            draft: z.boolean().default(false).optional(),
        }),
});

const certificationsCollection = defineCollection({
    loader: glob({
        pattern: "**/*.{json,yaml,yml}",
        base: "./src/content/certifications",
    }),
    schema: z.object({
        name: z.string(),
        issuer: z.string(),
        date: z.string(), // or date object
        badge: z.string().optional(),
        url: z.string().url().optional(),
        starred: z.boolean().default(false).optional(),
    }),
});

export const collections = {
    projects: projectsCollection,
    certifications: certificationsCollection,
};
