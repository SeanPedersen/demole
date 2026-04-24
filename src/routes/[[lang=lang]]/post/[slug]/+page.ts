import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';
import type { PostMeta } from '$lib/posts';
import { langFromParams, t } from '$lib/i18n';

type MdModule = {
	default: unknown;
	metadata: PostMeta;
};

const modules = import.meta.glob<MdModule>('/src/posts/*/*.md');

export const load: PageLoad = async ({ params }) => {
	const lang = langFromParams(params.lang);
	const key = `/src/posts/${lang}/${params.slug}.md`;
	const loader = modules[key];
	if (!loader) throw error(404, t(lang).notFoundPost);
	const post = await loader();
	return {
		slug: params.slug,
		lang,
		content: post.default,
		meta: post.metadata
	};
};

export const prerender = true;

export function entries() {
	return Object.keys(modules).map((path) => {
		const parts = path.split('/');
		const fileLang = parts[parts.length - 2];
		const slug = parts[parts.length - 1].replace(/\.md$/, '');
		return { lang: fileLang === 'de' ? undefined : fileLang, slug };
	});
}
