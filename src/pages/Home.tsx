import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TrustBadges from '../components/home/TrustBadges';
import FeaturedCategories from '../components/home/FeaturedCategories';
import PopularItems from '../components/home/PopularItems';
import BlogPreview from '../components/home/BlogPreview';
import ShowroomSection from '../components/home/ShowroomSection';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-32">
      <HeroSection />
      <TrustBadges />
      <FeaturedCategories />
      <PopularItems />
      <BlogPreview />
      <ShowroomSection />
    </div>
  );
};

export default Home;
