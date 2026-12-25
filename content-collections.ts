import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMarkdown } from "@content-collections/markdown";
import { z } from "zod";

const projects = defineCollection({
	name: "projects",
	directory: "content/projects",
	include: "*.md",
	schema: z.object({
		name: z.string(),
        id: z.string(),
        description: z.string(),
		source: z.string(),
	}),
	transform: async (document, context) => {
		const html = await compileMarkdown(context, document);
		return {
			...document,
			html,
		};
	},
});

export default defineConfig({
	content: [projects]
});
