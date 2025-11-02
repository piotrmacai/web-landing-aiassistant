

import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import WebAppIcon from './icons/WebAppIcon';
import TelegramIcon from './icons/TelegramIcon';
import SlackIcon from './icons/SlackIcon';
import WhatsAppIcon from './icons/WhatsAppIcon';

// FIX: Replaced JSX.Element with React.ReactElement to avoid relying on global JSX namespace.
const channelIcons: { [key: string]: React.ReactElement } = {
    webapp: <WebAppIcon />,
    telegram: <TelegramIcon />,
    slack: <SlackIcon />,
    whatsapp: <WhatsAppIcon />,
};

type ChannelCardData = {
    id: string;
    name: string;
    description: string;
}

const Channels: React.FC = () => {
    const t = useTranslations();
    const channelsData = t('channels.cards') as ChannelCardData[];
    
    return (
        <section className="py-20 bg-brand-light-secondary dark:bg-brand-dark-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('channels.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                       {t('channels.description')}
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {channelsData.map(channel => (
                        <div key={channel.id} className="bg-white dark:bg-brand-dark p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-200 dark:border-gray-700 text-center">
                            <div className="bg-brand-blue-light/10 text-brand-blue dark:bg-brand-blue-light/20 dark:text-brand-blue-light w-16 h-16 rounded-xl flex items-center justify-center mb-6 mx-auto">
                                <div className="w-8 h-8">
                                    {channelIcons[channel.id]}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">{channel.name}</h3>
                            <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">{channel.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Channels;