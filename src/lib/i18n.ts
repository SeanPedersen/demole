import type { Lang } from './posts';

type Dict = {
	tagline: string;
	homeTitle: string;
	notFoundPost: string;
};

const strings: Record<Lang, Dict> = {
	de: {
		tagline: 'Every story must be told',
		homeTitle: 'RAW.SCRIPTS – Every story must be told',
		notFoundPost: 'Geschichte nicht gefunden'
	},
	en: {
		tagline: 'Every story must be told',
		homeTitle: 'RAW.SCRIPTS – Every story must be told',
		notFoundPost: 'Story not found'
	}
};

export function t(lang: Lang): Dict {
	return strings[lang];
}

export function langFromParams(param: string | undefined): Lang {
	return param === 'en' ? 'en' : 'de';
}

export function pathPrefix(lang: Lang): string {
	return lang === 'en' ? '/en' : '';
}
