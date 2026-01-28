import React from 'react';
import { MapPin, Clock, Building2 } from 'lucide-react';

import ShowroomHero from '../components/showroom/ShowroomHero';
import ShowroomLocations from '../components/showroom/ShowroomLocations';

const Showroom: React.FC = () => {
    const locations = [
        { city: 'Toshkent', address: 'Shayxontohur tumani, Labzak ko‘chasi, 12-uy', phone: '+998 71 123 45 67', hours: '09:00 - 21:00' },
        { city: 'Samarqand', address: 'Mirzo Ulug‘bek ko‘chasi, 45-uy', phone: '+998 90 987 65 43', hours: '09:00 - 20:00' },
        { city: 'Andijon', address: 'Bobur shoh ko‘chasi, 8-uy', phone: '+998 91 123 00 00', hours: '10:00 - 19:00' }
    ];

    return (
        <div className="pb-32 space-y-32 animate-in fade-in duration-700">
            <ShowroomHero />
            <ShowroomLocations locations={locations} />
        </div>
    );
};

export default Showroom;
