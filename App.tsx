
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Process from './components/Process';
import Integrations from './components/Integrations';
import Channels from './components/Channels';
import Video from './components/Video';
import UseCases from './components/UseCases';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';

const App: React.FC = () => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme === 'dark';
        }
        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(prevMode => !prevMode);
    };

    return (
        <div className="bg-brand-light dark:bg-brand-dark text-brand-text-light dark:text-brand-text-dark transition-colors duration-300">
            <div className="relative overflow-hidden">
              <div className="absolute inset-0 dotted-bg"></div>
              <div className="relative">
                <Header />
                <Hero />
              </div>
            </div>
            <Features />
            <Process />
            <Integrations />
            <Channels />
            <Video />
            <UseCases />
            <Testimonials />
            <CTA />
            <Footer isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
        </div>
    );
};

export default App;
