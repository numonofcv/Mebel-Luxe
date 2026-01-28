import React from 'react';
import { Globe, Award, Truck, Zap, ArrowRight } from 'lucide-react';

import DealersHero from '../components/dealers/DealersHero';
import DealersBenefits from '../components/dealers/DealersBenefits';
import DealersInquiryForm from '../components/dealers/DealersInquiryForm';

const Dealers: React.FC = () => {
    return (
        <div className="pb-32 space-y-32 animate-in fade-in duration-700">
            <DealersHero />
            <section className="container mx-auto px-4 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <DealersBenefits />
                    <DealersInquiryForm />
                </div>
            </section>
        </div>
    );
};

export default Dealers;
