
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import AInsiderLogo from './icons/AInsiderLogo';

interface FooterProps {
    isDarkMode: boolean;
    toggleTheme: () => void;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode, toggleTheme }) => {
    const t = useTranslations();

    return (
        <footer className="bg-brand-light dark:bg-brand-dark border-t border-gray-200 dark:border-gray-800">
            <div className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-4 lg:grid-cols-6 gap-8">
                    <div className="lg:col-span-2">
                         <div className="flex items-center space-x-3">
                           <AInsiderLogo />
                           <span className="text-xl font-bold text-brand-dark dark:text-brand-light">AINSIDER AI</span>
                        </div>
                        <p className="mt-4 text-gray-500 dark:text-gray-400">{t('footer.tagline')}</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-dark dark:text-white mb-4">{t('footer.solutions.title')}</h4>
                        <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                            {(t('footer.solutions.links') as string[]).map(link => <li key={link}><a href="#" className="hover:text-brand-blue">{link}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-dark dark:text-white mb-4">{t('footer.company.title')}</h4>
                        <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                             {(t('footer.company.links') as string[]).map(link => <li key={link}><a href="#" className="hover:text-brand-blue">{link}</a></li>)}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-brand-dark dark:text-white mb-4">{t('footer.legal.title')}</h4>
                        <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                            {(t('footer.legal.links') as string[]).map(link => <li key={link}><a href="#" className="hover:text-brand-blue">{link}</a></li>)}
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">{t('footer.copyright').replace('{year}', new Date().getFullYear().toString())}</p>
                    <div className="flex items-center space-x-4 mt-4 md:mt-0">
                       <a href="#" className="text-gray-400 hover:text-brand-blue">
                           <span className="sr-only">Facebook</span>
                           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                               <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                           </svg>
                       </a>
                       <a href="#" className="text-gray-400 hover:text-brand-blue">
                           <span className="sr-only">Twitter</span>
                           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                               <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.71v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                           </svg>
                       </a>
                       <a href="#" className="text-gray-400 hover:text-brand-blue">
                           <span className="sr-only">LinkedIn</span>
                           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                           </svg>
                       </a>
                       <div className="w-px h-6 bg-gray-300 dark:bg-gray-700 hidden md:block"></div>
                       <button onClick={toggleTheme} className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" aria-label="Toggle theme">
                            {isDarkMode ? 
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm-.707 8.486a1 1 0 011.414 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.414zM3 11a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
                                </svg> :
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                                </svg>
                            }
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
