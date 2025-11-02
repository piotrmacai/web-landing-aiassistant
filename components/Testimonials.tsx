import React from 'react';
import { useTranslations } from '../hooks/useTranslations';

const TestimonialCard: React.FC<{ quote: string; name: string; title: string; avatar: string }> = ({ quote, name, title, avatar }) => {
    return (
        <div className="bg-white dark:bg-brand-dark-secondary p-8 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-300 mb-6">"{quote}"</p>
            <div className="flex items-center">
                <img src={avatar} alt={name} className="w-12 h-12 rounded-full mr-4" />
                <div>
                    <p className="font-bold text-brand-dark dark:text-white">{name}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
                </div>
            </div>
        </div>
    );
};

const Testimonials: React.FC = () => {
    const t = useTranslations();
    const testimonialsData = t('testimonials.cards') as Array<{quote: string; name: string; title: string; avatar: string}>;
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-brand-dark dark:text-white">{t('testimonials.title')}</h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-3xl mx-auto">
                        {t('testimonials.description')}
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonialsData.map((testimonial, index) => (
                        <TestimonialCard
                            key={index}
                            quote={testimonial.quote}
                            name={testimonial.name}
                            title={testimonial.title}
                            avatar={testimonial.avatar}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
