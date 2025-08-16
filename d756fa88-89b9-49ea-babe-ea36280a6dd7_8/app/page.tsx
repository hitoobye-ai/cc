
'use client';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroBanner from '../components/HeroBanner';
import ShopByCity from '../components/ShopByCity';
import FeaturedProducts from '../components/FeaturedProducts';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroBanner />
        <ShopByCity />
        <FeaturedProducts />
      </main>
      <Footer />
    </div>
  );
}
