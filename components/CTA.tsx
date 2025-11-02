import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const CTA: React.FC = () => {
    const t = useTranslations();

    return (
        <section className="bg-brand-light-secondary dark:bg-brand-dark-secondary py-20">
            <div className="container mx-auto px-6">
                <div className="bg-brand-blue dark:bg-brand-blue-light rounded-2xl p-10 md:p-16 text-center shadow-2xl relative overflow-hidden">
                    <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-white/10"></div>
                    <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-white/10"></div>
                    <div className="relative z-10">
                        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                            {t('cta.title')}
                        </h2>
                        <p className="text-lg text-blue-100 dark:text-blue-200 max-w-2xl mx-auto mb-8">
                            {t('cta.description')}
                        </p>
                        <button className="bg-white dark:bg-brand-dark text-brand-blue dark:text-white font-bold py-4 px-10 rounded-full shadow-lg hover:scale-105 transform transition-transform duration-300">
                            {t('cta.button')}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;
