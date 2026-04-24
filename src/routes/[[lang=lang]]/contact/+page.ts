import { langFromParams } from '$lib/i18n';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => ({ lang: langFromParams(params.lang) });

export const entries = () => [{ lang: undefined }, { lang: 'en' }];
