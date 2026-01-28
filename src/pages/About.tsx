import React from 'react';
import { Sparkles, Award, Heart, Target, Globe, Shield } from 'lucide-react';

import AboutHero from '../components/about/AboutHero';
import AboutHistory from '../components/about/AboutHistory';
import AboutMission from '../components/about/AboutMission';

const About: React.FC = () => {
    return (
        <div className="pb-32 space-y-32 animate-in fade-in duration-700">
            <AboutHero />
            <AboutHistory />
            <AboutMission />
        </div>
    );
};

export default About;
