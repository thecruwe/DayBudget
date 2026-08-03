import { i18n } from '@/i18n';

type TLocaleOptions = {
    param?: Record<string, unknown> | null,
};

const translateText = (
    text: any,
    options: TLocaleOptions = { param: null },
): string => {
    const { t, te } = i18n.global;
    if (!te(text)) {
        // TODO: Перевести на logger
        console.log('translation not found:', text);
    }
    if (!t(text)) {
        return 'no translated';
    }
    return options.param ? t(text, options.param) : t(text);
};

export default translateText;
