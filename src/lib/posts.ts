export type Lang = 'de' | 'en';

export type PostMeta = {
	title: string;
	date: string;
	displayDate?: string;
	author: string;
	excerpt: string;
	readingTime?: string;
	cover?: string;
	coverAlt?: string;
	translationSlug?: string;
};

export type PostSummary = PostMeta & { slug: string; lang: Lang };

type MdModule = { metadata: PostMeta };

export async function getAllPosts(lang: Lang = 'de'): Promise<PostSummary[]> {
	const modules = import.meta.glob<MdModule>('/src/posts/*/*.md', { eager: true });
	const posts: PostSummary[] = [];
	for (const [path, mod] of Object.entries(modules)) {
		const parts = path.split('/');
		const fileLang = parts[parts.length - 2] as Lang;
		if (fileLang !== lang) continue;
		const slug = parts[parts.length - 1].replace(/\.md$/, '');
		posts.push({ slug, lang: fileLang, ...mod.metadata });
	}
	posts.sort((a, b) => (a.date < b.date ? 1 : -1));
	return posts;
}
