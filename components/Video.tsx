
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';
import PlayIcon from './icons/PlayIcon';

const Video: React.FC = () => {
    const t = useTranslations();

    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('video.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                        {t('video.description')}
                    </p>
                </div>

                <div className="max-w-5xl mx-auto">
                    <div className="relative group aspect-video bg-brand-dark rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
                        {/* Placeholder for the video thumbnail. Replace src with your video thumbnail */}
                        <img 
                            src="https://picsum.photos/seed/ai-video/1280/720" 
                            alt="AI Assistant in action" 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-300"></div>

                        {/* Play Button */}
                        <button 
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-24 md:h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30"
                            aria-label={t('video.playButton')}
                        >
                            <PlayIcon className="w-8 h-8 md:w-10 md:h-10 ml-1" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Video;