import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const Hero: React.FC = () => {
    const t = useTranslations();
    
    return (
        <section className="pt-40 pb-20">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="text-center md:text-left">
                        <p className="text-brand-blue dark:text-brand-blue-light font-semibold mb-2">{t('hero.subheading')}</p>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-brand-dark dark:text-white leading-tight mb-4">
                            {t('hero.title')}
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                            {t('hero.description')}
                        </p>
                        <div className="flex items-center justify-center md:justify-start space-x-4">
                            <button className="bg-brand-dark dark:bg-brand-light text-white dark:text-brand-dark font-semibold py-3 px-8 rounded-full shadow-lg hover:opacity-90 transition-opacity">
                                {t('hero.buttonPrimary')}
                            </button>
                            <button className="bg-gray-200 dark:bg-brand-dark-secondary text-brand-dark dark:text-white font-semibold py-3 px-8 rounded-full hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors">
                                {t('hero.buttonSecondary')}
                            </button>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute top-0 -left-4 w-16 h-16 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute top-0 -right-4 w-16 h-16 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-16 h-16 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
                        
                        <div className="bg-brand-dark-secondary p-4 lg:p-6 rounded-2xl shadow-2xl border border-gray-700">
                            <div className="flex items-center justify-between mb-4">
                               <div className="flex space-x-2">
                                   <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                                   <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                                   <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                               </div>
                               <div className="w-32 h-2 bg-gray-600 rounded-full"></div>
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div className="col-span-1 bg-gray-700/50 rounded-lg p-3 space-y-4">
                                    {[1,2,3,4,5].map(i => (
                                        <div key={i} className="flex items-center space-x-3">
                                            <div className="w-8 h-8 bg-gray-600 rounded-full"></div>
                                            <div className="flex-1 h-2 bg-gray-600 rounded-full"></div>
                                        </div>
                                    ))}
                                </div>
                                <div className="col-span-2 space-y-4">
                                    <div className="bg-gray-700/50 h-24 rounded-lg flex items-center justify-center">
                                        <div className="w-10 h-10 border-2 border-gray-500 rounded-full flex items-center justify-center">
                                            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                                        </div>
                                    </div>
                                    <div className="bg-gray-700/50 h-32 rounded-lg p-4 flex flex-col justify-end space-y-3">
                                        <div className="bg-white/90 text-gray-800 rounded-lg py-2 px-4 w-fit self-end flex items-center space-x-2">
                                            <svg className="w-5 h-5 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M2.003 5.449a.998.998 0 0 1 1.523-.854l16.953 9.802a.998.998 0 0 1 0 1.707l-16.953 9.803A.998.998 0 0 1 2 25.052V5.449Z"/></svg>
                                            <span className="font-semibold text-sm">Gmail Integration</span>
                                        </div>
                                         <div className="bg-white/90 text-gray-800 rounded-lg py-2 px-4 w-fit self-start flex items-center space-x-2">
                                            <svg className="w-5 h-5" viewBox="0 0 122.88 122.88" fill="#4A154B"><path d="M25.87 25.87a6.24 6.24 0 0 1 6.24-6.24h18.33a6.24 6.24 0 0 1 6.24 6.24v18.33a6.24 6.24 0 1 1 -12.48 0V32.11a6.24 6.24 0 0 0 -6.24-6.24H25.87a6.24 6.24 0 0 1 0-12.48v12.48z" /><path d="M97.01 97.01a6.24 6.24 0 0 1-6.24 6.24H72.44a6.24 6.24 0 0 1-6.24-6.24V78.68a6.24 6.24 0 1 1 12.48 0v12.09a6.24 6.24 0 0 0 6.24 6.24h12.09a6.24 6.24 0 0 1 0 12.48z" fill="#36C5F0" /><path d="M25.87 97.01a6.24 6.24 0 0 1-6.24-6.24V72.44a6.24 6.24 0 0 1 6.24-6.24h18.33a6.24 6.24 0 1 1 0 12.48H32.11a6.24 6.24 0 0 0 -6.24 6.24v12.09a6.24 6.24 0 0 1 -12.48 0h12.48z" fill="#2EB67D" /><path d="M97.01 25.87a6.24 6.24 0 0 1 6.24 6.24v18.33a6.24 6.24 0 0 1-6.24 6.24H78.68a6.24 6.24 0 1 1 0-12.48h12.09a6.24 6.24 0 0 0 6.24-6.24V25.87a6.24 6.24 0 0 1 12.48 0v-12.48z" fill="#ECB22E" /></svg>
                                            <span className="font-semibold text-sm">Slack Integration</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
