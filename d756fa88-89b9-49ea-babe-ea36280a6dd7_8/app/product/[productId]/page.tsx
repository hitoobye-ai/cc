
import { Suspense } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import ProductDetail from './ProductDetail';

export async function generateStaticParams() {
  return [
    // Original products (1-6)
    { productId: '1' },
    { productId: '2' },
    { productId: '3' },
    { productId: '4' },
    { productId: '5' },
    { productId: '6' },
    // Chennai products (101-108)
    { productId: '101' },
    { productId: '102' },
    { productId: '103' },
    { productId: '104' },
    { productId: '105' },
    { productId: '106' },
    { productId: '107' },
    { productId: '108' },
    // Bangalore products (201-208)
    { productId: '201' },
    { productId: '202' },
    { productId: '203' },
    { productId: '204' },
    { productId: '205' },
    { productId: '206' },
    { productId: '207' },
    { productId: '208' },
    // Hyderabad products (301-308)
    { productId: '301' },
    { productId: '302' },
    { productId: '303' },
    { productId: '304' },
    { productId: '305' },
    { productId: '306' },
    { productId: '307' },
    { productId: '308' },
    // Mumbai products (401-408)
    { productId: '401' },
    { productId: '402' },
    { productId: '403' },
    { productId: '404' },
    { productId: '405' },
    { productId: '406' },
    { productId: '407' },
    { productId: '408' },
    // Delhi products (501-508)
    { productId: '501' },
    { productId: '502' },
    { productId: '503' },
    { productId: '504' },
    { productId: '505' },
    { productId: '506' },
    { productId: '507' },
    { productId: '508' },
    // Pune products (601-608)
    { productId: '601' },
    { productId: '602' },
    { productId: '603' },
    { productId: '604' },
    { productId: '605' },
    { productId: '606' },
    { productId: '607' },
    { productId: '608' },
  ];
}

export default function ProductPage({ params }: { params: { productId: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Suspense fallback={<div className="py-20 text-center">Loading product details...</div>}>
          <ProductDetail productId={params.productId} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
