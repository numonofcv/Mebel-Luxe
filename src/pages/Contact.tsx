import React, { useState } from 'react';
import { Phone, Mail, Check, Send } from 'lucide-react';

import ContactInfo from '../components/contact/ContactInfo';
import ContactForm from '../components/contact/ContactForm';

const Contact: React.FC = () => {
    const [sent, setSent] = useState(false);

    const handleContactSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 5000);
    };

    return (
        <div className="pb-32 space-y-24 animate-in fade-in duration-700">
            <section className="container mx-auto px-4 lg:px-8 pt-16">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32">
                    <ContactInfo />
                    <ContactForm sent={sent} handleContactSubmit={handleContactSubmit} />
                </div>
            </section>
        </div>
    );
};

export default Contact;
