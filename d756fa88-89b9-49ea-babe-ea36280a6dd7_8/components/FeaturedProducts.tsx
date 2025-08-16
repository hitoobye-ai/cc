'use client';
import Link from 'next/link';

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: 'Samsung 980 PRO NVMe SSD',
      brand: 'Samsung',
      model: '980 PRO',
      capacity: '1TB',
      condition: 'Brand New',
      price: '₹12,999',
      originalPrice: '₹15,999',
      image: 'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20drive%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20sleek%20black%20M.2%20form%20factor%2C%20premium%20storage%20device%2C%20studio%20lighting&width=300&height=300&seq=samsung-980-pro&orientation=squarish',
      specs: ['PCIe 4.0', 'M.2 2280', '7,000 MB/s', '5-Year Warranty'],
      city: 'Bangalore',
      inStock: true
    },
    {
      id: 2,
      name: 'Western Digital Black SN850X',
      brand: 'Western Digital',
      model: 'Black SN850X',
      capacity: '2TB',
      condition: 'Brand New',
      price: '₹18,499',
      originalPrice: '₹22,999',
      image: 'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20NVMe%20SSD%20on%20white%20background%2C%20professional%20product%20shot%2C%20black%20gaming%20SSD%20with%20heatsink%2C%20high-performance%20storage%2C%20studio%20photography&width=300&height=300&seq=wd-black-sn850x&orientation=squarish',
      specs: ['PCIe 4.0', 'M.2 2280', '7,300 MB/s', '5-Year Warranty'],
      city: 'Chennai',
      inStock: true
    },
    {
      id: 3,
      name: 'Seagate IronWolf Pro HDD',
      brand: 'Seagate',
      model: 'IronWolf Pro',
      capacity: '8TB',
      condition: 'Brand New',
      price: '₹24,999',
      originalPrice: '₹28,999',
      image: 'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%208TB%20hard%20drive%20on%20clean%20white%20background%2C%20professional%20NAS%20storage%20device%2C%20silver%20and%20black%20enterprise%20HDD%2C%203.5%20inch%20form%20factor&width=300&height=300&seq=seagate-ironwolf&orientation=squarish',
      specs: ['7200 RPM', '256MB Cache', 'CMR Technology', '5-Year Warranty'],
      city: 'Hyderabad',
      inStock: true
    },
    {
      id: 4,
      name: 'Kingston NV2 NVMe SSD',
      brand: 'Kingston',
      model: 'NV2',
      capacity: '500GB',
      condition: 'Brand New',
      price: '₹3,499',
      originalPrice: '₹4,499',
      image: 'https://readdy.ai/api/search-image?query=Kingston%20NV2%20NVMe%20SSD%20on%20white%20background%2C%20budget-friendly%20M.2%20storage%20drive%2C%20blue%20and%20black%20design%2C%20compact%20form%20factor%2C%20professional%20product%20photography&width=300&height=300&seq=kingston-nv2&orientation=squarish',
      specs: ['PCIe 3.0', 'M.2 2280', '3,500 MB/s', '3-Year Warranty'],
      city: 'Pune',
      inStock: true
    },
    {
      id: 5,
      name: 'QNAP TS-464 NAS Server',
      brand: 'QNAP',
      model: 'TS-464',
      capacity: '4-Bay',
      condition: 'Brand New',
      price: '₹45,999',
      originalPrice: '₹52,999',
      image: 'https://readdy.ai/api/search-image?query=QNAP%20TS-464%204-bay%20NAS%20server%20on%20white%20background%2C%20professional%20network%20storage%20device%2C%20sleek%20white%20tower%20design%2C%20enterprise%20storage%20solution%2C%20studio%20lighting&width=300&height=300&seq=qnap-ts464&orientation=squarish',
      specs: ['Intel Celeron N5105', '8GB RAM', 'Gigabit Ethernet', '2-Year Warranty'],
      city: 'Mumbai',
      inStock: true
    },
    {
      id: 6,
      name: 'Crucial MX4 SATA SSD',
      brand: 'Crucial',
      model: 'MX4',
      capacity: '1TB',
      condition: 'Refurbished',
      price: '₹6,999',
      originalPrice: '₹9,999',
      image: 'https://readdy.ai/api/search-image?query=Crucial%20MX4%201TB%20SATA%20SSD%20on%20clean%20white%20background%2C%20reliable%202.5%20inch%20solid%20state%20drive%2C%20blue%20and%20gray%20design%2C%20mainstream%20storage%20solution&width=300&height=300&seq=crucial-mx4&orientation=squarish',
      specs: ['SATA III', '2.5" Form Factor', '560 MB/s Read', '5-Year Warranty'],
      city: 'Delhi',
      inStock: false
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Featured Products</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hand-picked premium storage solutions from our inventory across India. Get the best deals on enterprise and consumer storage devices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-lg border hover:shadow-xl transition-shadow duration-300">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover object-center rounded-t-xl"
                />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    product.condition === 'Brand New' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {product.condition}
                  </span>
                </div>
                {!product.inStock && (
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800">
                      Out of Stock
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <i className="ri-map-pin-line mr-1 w-4 h-4 flex items-center justify-center"></i>
                  <span>{product.city}</span>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 mb-3">{product.brand} {product.model} - {product.capacity}</p>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                      {spec}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-blue-600">{product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link href={`/product/${product.id}`} className="flex-1">
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
                      View Details
                    </button>
                  </Link>
                  <button 
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      product.inStock 
                        ? 'bg-green-600 hover:bg-green-700 text-white' 
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    disabled={!product.inStock}
                  >
                    <i className="ri-shopping-cart-line w-5 h-5 flex items-center justify-center"></i>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/data-storage">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
              View All Products
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}