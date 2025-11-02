
import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const ProcessStep: React.FC<{ number: string; title: string; children: React.ReactNode }> = ({ number, title, children }) => {
    return (
        <div className="relative pl-12">
            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-brand-blue/10 dark:bg-brand-blue/20 text-brand-blue dark:text-brand-blue-light flex items-center justify-center font-bold">
                {number}
            </div>
            <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2">{title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{children}</p>
        </div>
    );
};

const Process: React.FC = () => {
    const t = useTranslations();
    const processSteps = t('process.steps') as Array<{title: string, description: string}>;

    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('process.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                        {t('process.description')}
                    </p>
                </div>
                <div className="mx-auto grid md:grid-cols-2 gap-x-12 gap-y-16">
                     {processSteps.map((step, index) => (
                         <ProcessStep key={index} number={`0${index + 1}`} title={step.title}>
                            {step.description}
                        </ProcessStep>
                     ))}
                </div>
            </div>
        </section>
    );
};

export default Process;
