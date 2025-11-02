
import React from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';
import { useLanguage } from '../contexts/LanguageContext';
import { useTranslations } from '../hooks/useTranslations';
import AInsiderLogo from './icons/AInsiderLogo';

const Header: React.FC = () => {
    const { language, setLanguage } = useLanguage();
    const t = useTranslations();

    return (
        <header className="absolute top-0 left-0 right-0 z-10">
            <div className="container mx-auto px-6 py-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <div className="flex items-center space-x-3">
                           <AInsiderLogo />
                           <span className="text-xl font-bold text-brand-dark dark:text-brand-light">AINSIDER AI</span>
                        </div>
                        <nav className="hidden md:flex items-center space-x-6">
                            <a href="#" className="text-sm font-medium hover:text-brand-blue dark:hover:text-brand-blue-light transition-colors">{t('nav.home')}</a>
                            <a href="#" className="flex items-center text-sm font-medium hover:text-brand-blue dark:hover:text-brand-blue-light transition-colors">
                                {t('nav.solutions')} <ChevronDownIcon className="w-4 h-4 ml-1" />
                            </a>
                            <a href="#" className="text-sm font-medium hover:text-brand-blue dark:hover:text-brand-blue-light transition-colors">{t('nav.useCases')}</a>
                             <a href="#" className="flex items-center text-sm font-medium hover:text-brand-blue dark:hover:text-brand-blue-light transition-colors">
                                {t('nav.resources')} <ChevronDownIcon className="w-4 h-4 ml-1" />
                            </a>
                            <a href="#" className="text-sm font-medium hover:text-brand-blue dark:hover:text-brand-blue-light transition-colors">{t('nav.contact')}</a>
                        </nav>
                    </div>

                    <div className="flex items-center space-x-4">
                       <button className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                       </button>
                        <div className="bg-gray-200 dark:bg-brand-dark-secondary p-1 rounded-full flex items-center text-sm">
                            <button 
                                onClick={() => setLanguage('en')}
                                className={`px-3 py-1 rounded-full font-semibold transition-colors ${language === 'en' ? 'bg-white dark:bg-brand-blue text-brand-blue dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
                            >
                                en
                            </button>
                            <button 
                                onClick={() => setLanguage('pl')}
                                className={`px-3 py-1 rounded-full font-semibold transition-colors ${language === 'pl' ? 'bg-white dark:bg-brand-blue text-brand-blue dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}
                            >
                                pl
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
