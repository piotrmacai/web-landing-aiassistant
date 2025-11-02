
import React, { useState, useEffect } from 'react';
import CheckIcon from './icons/CheckIcon';
import { useTranslations } from '../hooks/useTranslations';

const useCaseImages: { [key: string]: string } = {
    'Customer Support': "https://picsum.photos/id/1/600/400",
    'E-commerce': "https://picsum.photos/id/10/600/400",
    'Healthcare': "https://picsum.photos/id/20/600/400",
    'Internal Operations': "https://picsum.photos/id/30/600/400"
};

type UseCaseData = {
    [key: string]: {
        description: string;
        points: string[];
    }
}

const UseCases: React.FC = () => {
    const t = useTranslations();
    const useCaseData = t('useCases.data') as UseCaseData;
    const tabs = Object.keys(useCaseData);
    const [activeTab, setActiveTab] = useState<string>(tabs[0]);

    // This effect synchronizes the active tab state when the language changes.
    // If the current `activeTab` (from the previous language) is not a valid key
    // in the new language's `useCaseData`, it resets to the first available tab.
    useEffect(() => {
        if (!tabs.includes(activeTab)) {
            setActiveTab(tabs[0]);
        }
    }, [tabs, activeTab]);

    // To prevent a crash during the re-render after a language change (before the effect runs),
    // we determine the correct tab to display for the current render. If the state `activeTab`
    // is invalid, we fall back to the first tab of the current language.
    const currentActiveTab = tabs.includes(activeTab) ? activeTab : tabs[0];
    const activeData = useCaseData[currentActiveTab];
    
    // This logic relies on the order of keys being consistent between useCaseImages and the translation data.
    const originalKey = Object.keys(useCaseImages)[tabs.indexOf(currentActiveTab)];

    return (
        <section className="py-20 bg-brand-light-secondary dark:bg-brand-dark-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('useCases.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                        {t('useCases.description')}
                    </p>
                </div>

                <div className="mx-auto">
                    <div className="bg-white dark:bg-brand-dark p-2 rounded-xl shadow-md flex space-x-2 mb-8">
                        {tabs.map((tab, index) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`w-full py-3 px-4 text-sm font-bold rounded-lg transition-colors duration-300 ${currentActiveTab === tab ? 'bg-brand-blue text-white' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                            >
                                <span className="hidden md:inline">0{index + 1}</span> {tab}
                            </button>
                        ))}
                    </div>

                    <div className="bg-white dark:bg-brand-dark rounded-2xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700">
                        <div className="grid md:grid-cols-2">
                            <div className="p-8 lg:p-12">
                                <h3 className="text-2xl font-bold mb-4 text-brand-dark dark:text-white">{currentActiveTab}</h3>
                                <p className="text-gray-600 dark:text-gray-300 mb-6">{activeData.description}</p>
                                <ul className="space-y-3">
                                    {activeData.points.map(point => (
                                        <li key={point} className="flex items-start">
                                            <CheckIcon className="w-5 h-5 text-teal-500 mt-1 mr-3 flex-shrink-0" />
                                            <span>{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                             <div className="bg-gray-100 dark:bg-brand-dark-secondary">
                                <img src={useCaseImages[originalKey]} alt={currentActiveTab} className="object-cover w-full h-full min-h-[300px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default UseCases;
