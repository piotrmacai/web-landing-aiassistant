

import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import GmailIcon from './icons/GmailIcon';
import DriveIcon from './icons/DriveIcon';
import CalendarIcon from './icons/CalendarIcon';
import NotionIcon from './icons/NotionIcon';
import SlackIcon from './icons/SlackIcon';
import CrmIcon from './icons/CrmIcon';
import PlusIcon from './icons/PlusIcon';


// FIX: Replaced JSX.Element with React.ReactElement to avoid relying on global JSX namespace.
const serviceIcons: { [key: string]: React.ReactElement } = {
    'Gmail': <GmailIcon />,
    'Google Drive': <DriveIcon />,
    'Google Calendar': <CalendarIcon />,
    'Notion': <NotionIcon />,
    'Slack': <SlackIcon />,
    'Your CRM': <CrmIcon />,
    'And more...': <PlusIcon />,
    // Polish keys mapping
    'Dysk Google': <DriveIcon />,
    'Kalendarz Google': <CalendarIcon />,
    'Twój CRM': <CrmIcon />,
    'I więcej...': <PlusIcon />,
};

const Integrations: React.FC = () => {
    const t = useTranslations();
    const services = t('integrations.services') as string[];
    
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('integrations.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                        {t('integrations.description')}
                    </p>
                </div>

                <div className="mx-auto">
                    <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-12">
                        {services.map((service) => (
                            <div key={service} className="flex flex-col items-center gap-3 text-center w-24">
                                <div className="w-20 h-20 bg-gray-100 dark:bg-brand-dark-secondary rounded-2xl flex items-center justify-center text-brand-dark dark:text-brand-light transition-all duration-300 group hover:bg-brand-blue dark:hover:bg-brand-blue-light hover:shadow-lg hover:scale-105">
                                    <div className="h-10 w-10 text-gray-500 dark:text-gray-400 group-hover:text-white transition-colors duration-300">
                                        {serviceIcons[service]}
                                    </div>
                                </div>
                                <span className="font-semibold text-sm">{service}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Integrations;
