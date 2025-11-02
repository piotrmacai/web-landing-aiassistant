import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

// FIX: Replaced JSX.Element with React.ReactElement to avoid relying on global JSX namespace.
const featureIcons: { [key: string]: React.ReactElement } = {
    personalized: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>,
    integration: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>,
    technology: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6V3m0 18v-3" /></svg>,
    partnership: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.124-1.282-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.124-1.282-.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
};

// FIX: Replaced JSX.Element with React.ReactElement to avoid relying on global JSX namespace.
const FeatureCard: React.FC<{ icon: React.ReactElement; title: string; children: React.ReactNode }> = ({ icon, title, children }) => {
    return (
        <div className="bg-white dark:bg-brand-dark-secondary p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-200 dark:border-gray-700">
            <div className="bg-brand-blue-light/10 text-brand-blue dark:bg-brand-blue-light/20 dark:text-brand-blue-light w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-3">{title}</h3>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{children}</p>
        </div>
    );
};

const Features: React.FC = () => {
    const t = useTranslations();
    const featuresData = t('features.cards') as Array<{id: string, title: string, description: string}>;

    return (
        <section className="py-20 bg-brand-light-secondary dark:bg-brand-dark-secondary">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('features.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                       {t('features.description')}
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuresData.map(feature => (
                        <FeatureCard
                            key={feature.id}
                            icon={featureIcons[feature.id]}
                            title={feature.title}
                        >
                            {feature.description}
                        </FeatureCard>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;