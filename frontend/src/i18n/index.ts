import { createI18n } from "vue-i18n";
import { ELocale } from "@/components/LocalizationButton/domain/constants.ts";
import localeTextTranslationsRu from "@/i18n/utils/localeTextTranslationsRu.ts";
import localeTextTranslationsEn from "@/i18n/utils/localeTextTranslationsEn.ts";

function customRule(choice: number, choicesLength: number) {
    if (choice === 0) {
        return choicesLength < 4 ? 2 : 0;
    }

    const teen = choice > 10 && choice < 20;
    const endsWithOne = choice % 10 === 1;
    if (!teen && endsWithOne) {
        return choicesLength < 4 ? 0 : 1;
    }
    if (!teen && choice % 10 >= 2 && choice % 10 <= 4) {
        return choicesLength < 4 ? 1 : 2;
    }

    return choicesLength < 4 ? 2 : 3;
}

export const i18n = createI18n({
    legacy: false,
    fallbackLocale: ELocale.ru,
    locale: ELocale.ru,
    pluralizationRules: { ru: customRule },

    messages: {
        ru: localeTextTranslationsRu,
        en: localeTextTranslationsEn,
    },
});
