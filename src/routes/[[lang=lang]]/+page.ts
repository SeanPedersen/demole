import { getAllPosts } from '$lib/posts';
import { langFromParams } from '$lib/i18n';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	const lang = langFromParams(params.lang);
	const posts = await getAllPosts(lang);
	return { posts, lang };
};

export const entries = () => [{ lang: undefined }, { lang: 'en' }];
