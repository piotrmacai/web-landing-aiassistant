import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../lib/translations';

const get = (obj: any, path: string) => path.split('.').reduce((acc, part) => acc && acc[part], obj);

export const useTranslations = () => {
    const { language } = useLanguage();
    const t = (key: string): any => {
        const translation = get(translations[language], key);
        return translation || key;
    };
    return t;
};
