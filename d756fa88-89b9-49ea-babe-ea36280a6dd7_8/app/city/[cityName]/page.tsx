
import { Suspense } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import CityProductListing from './CityProductListing';

export async function generateStaticParams() {
  return [
    { cityName: 'chennai' },
    { cityName: 'bangalore' },
    { cityName: 'hyderabad' },
    { cityName: 'pune' },
    { cityName: 'mumbai' },
    { cityName: 'delhi' },
  ];
}

export default function CityPage({ params }: { params: { cityName: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Suspense fallback={<div className="py-20 text-center">Loading products...</div>}>
          <CityProductListing cityName={params.cityName} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
