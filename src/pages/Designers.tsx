import React from 'react';
import { Sparkles, Layers, Layout, FileText, FileDown, Check } from 'lucide-react';

import DesignersHero from '../components/designers/DesignersHero';
import DesignersResources from '../components/designers/DesignersResources';
import DesignersJoinSection from '../components/designers/DesignersJoinSection';

const Designers: React.FC = () => {
    const assets = [
        { name: 'Sofa Collection 2024 (3D)', format: 'MAX, FBX, OBJ', size: '120MB', type: 'model' },
        { name: 'Office Furniture Pack', format: 'FBX, OBJ', size: '85MB', type: 'model' },
        { name: 'Premium Texture Archive', format: 'JPEG, PNG (4K)', size: '450MB', type: 'texture' },
        { name: 'Brand Book & Colors', format: 'PDF', size: '15MB', type: 'catalog' }
    ];

    return (
        <div className="pb-32 space-y-32 animate-in fade-in duration-700">
            <DesignersHero />
            <DesignersResources assets={assets} />
            <DesignersJoinSection />
        </div>
    );
};

export default Designers;
