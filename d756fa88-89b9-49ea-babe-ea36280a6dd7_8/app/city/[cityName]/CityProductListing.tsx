
'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: number;
  name: string;
  brand: string;
  model: string;
  capacity: string;
  condition: string;
  price: string;
  originalPrice?: string;
  image: string;
  specs: string[];
  category: string;
  inStock: boolean;
  formFactor: string;
  interface: string;
  warranty: string;
}

export default function CityProductListing({ cityName }: { cityName: string }) {
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const cityDisplayName = cityName.charAt(0).toUpperCase() + cityName.slice(1);

  const getProductsForCity = (city: string): Product[] => {
    const baseProducts: Product[] = [
      {
        id: 101,
        name: 'Samsung 980 PRO NVMe SSD',
        brand: 'Samsung',
        model: '980 PRO',
        capacity: '1TB',
        condition: 'Brand New',
        price: '₹12,999',
        originalPrice: '₹15,999',
        image: 'https://readdy.ai/api/search-image?query=Samsung%20980%20PRO%20NVMe%20SSD%20drive%20on%20clean%20white%20background%2C%20professional%20product%20photography%2C%20sleek%20black%20M.2%20form%20factor%2C%20premium%20storage%20device%2C%20studio%20lighting&width=300&height=300&seq=samsung-980-pro-city&orientation=squarish',
        specs: ['PCIe 4.0', 'M.2 2280', '7,000 MB/s', '5-Year Warranty'],
        category: 'SSD',
        inStock: true,
        formFactor: 'M.2 2280',
        interface: 'PCIe 4.0',
        warranty: '5 Years'
      },
      {
        id: 102,
        name: 'Western Digital Black SN850X',
        brand: 'Western Digital',
        model: 'Black SN850X',
        capacity: '2TB',
        condition: 'Brand New',
        price: '₹18,499',
        originalPrice: '₹22,999',
        image: 'https://readdy.ai/api/search-image?query=Western%20Digital%20Black%20SN850X%20NVMe%20SSD%20on%20white%20background%2C%20professional%20product%20shot%2C%20black%20gaming%20SSD%20with%20heatsink%2C%20high-performance%20storage%2C%20studio%20photography&width=300&height=300&seq=wd-black-sn850x-city&orientation=squarish',
        specs: ['PCIe 4.0', 'M.2 2280', '7,300 MB/s', '5-Year Warranty'],
        category: 'SSD',
        inStock: true,
        formFactor: 'M.2 2280',
        interface: 'PCIe 4.0',
        warranty: '5 Years'
      },
      {
        id: 103,
        name: 'Seagate IronWolf Pro HDD',
        brand: 'Seagate',
        model: 'IronWolf Pro',
        capacity: '8TB',
        condition: 'Brand New',
        price: '₹24,999',
        originalPrice: '₹28,999',
        image: 'https://readdy.ai/api/search-image?query=Seagate%20IronWolf%20Pro%208TB%20hard%20drive%20on%20clean%20white%20background%2C%20professional%20NAS%20storage%20device%2C%20silver%20and%20black%20enterprise%20HDD%2C%203.5%20inch%20form%20factor&width=300&height=300&seq=seagate-ironwolf-city&orientation=squarish',
        specs: ['7200 RPM', '256MB Cache', 'CMR Technology', '5-Year Warranty'],
        category: 'HDD',
        inStock: true,
        formFactor: '3.5 inch',
        interface: 'SATA III',
        warranty: '5 Years'
      },
      {
        id: 104,
        name: 'Kingston NV2 NVMe SSD',
        brand: 'Kingston',
        model: 'NV2',
        capacity: '500GB',
        condition: 'Brand New',
        price: '₹3,499',
        originalPrice: '₹4,499',
        image: 'https://readdy.ai/api/search-image?query=Kingston%20NV2%20NVMe%20SSD%20on%20white%20background%2C%20budget-friendly%20M.2%20storage%20drive%2C%20blue%20and%20black%20design%2C%20compact%20form%20factor%2C%20professional%20product%20photography&width=300&height=300&seq=kingston-nv2-city&orientation=squarish',
        specs: ['PCIe 3.0', 'M.2 2280', '3,500 MB/s', '3-Year Warranty'],
        category: 'SSD',
        inStock: true,
        formFactor: 'M.2 2280',
        interface: 'PCIe 3.0',
        warranty: '3 Years'
      },
      {
        id: 105,
        name: 'QNAP TS-464 NAS Server',
        brand: 'QNAP',
        model: 'TS-464',
        capacity: '4-Bay',
        condition: 'Brand New',
        price: '₹45,999',
        originalPrice: '₹52,999',
        image: 'https://readdy.ai/api/search-image?query=QNAP%20TS-464%204-bay%20NAS%20server%20on%20white%20background%2C%20professional%20network%20storage%20device%2C%20sleek%20white%20tower%20design%2C%20enterprise%20storage%20solution%2C%20studio%20lighting&width=300&height=300&seq=qnap-ts464-city&orientation=squarish',
        specs: ['Intel Celeron N5105', '8GB RAM', 'Gigabit Ethernet', '2-Year Warranty'],
        category: 'NAS',
        inStock: true,
        formFactor: 'Tower',
        interface: 'Gigabit Ethernet',
        warranty: '2 Years'
      },
      {
        id: 106,
        name: 'Crucial MX4 SATA SSD',
        brand: 'Crucial',
        model: 'MX4',
        capacity: '1TB',
        condition: 'Refurbished',
        price: '₹6,999',
        originalPrice: '₹9,999',
        image: 'https://readdy.ai/api/search-image?query=Crucial%20MX4%201TB%20SATA%20SSD%20on%20clean%20white%20background%2C%20reliable%202.5%20inch%20solid%20state%20drive%2C%20blue%20and%20gray%20design%2C%20mainstream%20storage%20solution&width=300&height=300&seq=crucial-mx4-city&orientation=squarish',
        specs: ['SATA III', '2.5" Form Factor', '560 MB/s Read', '5-Year Warranty'],
        category: 'SSD',
        inStock: true,
        formFactor: '2.5 inch',
        interface: 'SATA III',
        warranty: '5 Years'
      },
      {
        id: 107,
        name: 'Synology DS923+ NAS',
        brand: 'Synology',
        model: 'DS923+',
        capacity: '4-Bay',
        condition: 'Brand New',
        price: '₹67,999',
        originalPrice: '₹74,999',
        image: 'https://readdy.ai/api/search-image?query=Synology%20DS923%20%204-bay%20NAS%20server%20on%20white%20background%2C%20professional%20network%20attached%20storage%2C%20black%20sleek%20design%2C%20enterprise%20grade%20storage%20solution&width=300&height=300&seq=synology-ds923-city&orientation=squarish',
        specs: ['AMD Ryzen R1600', '4GB RAM', 'Dual Gigabit', '3-Year Warranty'],
        category: 'NAS',
        inStock: true,
        formFactor: 'Desktop',
        interface: 'Gigabit Ethernet',
        warranty: '3 Years'
      },
      {
        id: 108,
        name: 'Intel Optane SSD P5800X',
        brand: 'Intel',
        model: 'Optane P5800X',
        capacity: '800GB',
        condition: 'Brand New',
        price: '₹89,999',
        originalPrice: '₹99,999',
        image: 'https://readdy.ai/api/search-image?query=Intel%20Optane%20P5800X%20enterprise%20SSD%20on%20white%20background%2C%20professional%20data%20center%20storage%2C%20premium%20silver%20and%20blue%20design%2C%20high-performance%20storage%20device&width=300&height=300&seq=intel-optane-city&orientation=squarish',
        specs: ['PCIe 4.0', 'U.2 15mm', '1.5M IOPS', '5-Year Warranty'],
        category: 'SSD',
        inStock: true,
        formFactor: 'U.2 15mm',
        interface: 'PCIe 4.0',
        warranty: '5 Years'
      }
    ];

    return baseProducts.map(product => ({ ...product, id: product.id + (cityName === 'chennai' ? 0 : cityName === 'bangalore' ? 100 : cityName === 'hyderabad' ? 200 : cityName === 'pune' ? 300 : cityName === 'mumbai' ? 400 : 500) }));
  };

  const products = getProductsForCity(cityName);

  const filteredProducts = products.filter(product => {
    return (
      (selectedBrand === '' || product.brand === selectedBrand) &&
      (selectedCategory === '' || product.category === selectedCategory) &&
      (selectedCondition === '' || product.condition === selectedCondition)
    );
  });

  const brands = [...new Set(products.map(p => p.brand))];
  const categories = [...new Set(products.map(p => p.category))];
  const conditions = [...new Set(products.map(p => p.condition))];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* City Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Data Storage Solutions in {cityDisplayName}
        </h1>
        <p className="text-xl text-gray-600">
          Premium storage devices available in {cityDisplayName} - {filteredProducts.length} products found
        </p>
      </div>

      <div className="flex gap-8">
        {/* Filters Sidebar */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <h3 className="font-semibold text-gray-800 mb-4">Filters</h3>
            
            {/* Brand Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
              <select 
                value={selectedBrand} 
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg pr-8"
              >
                <option value="">All Brands</option>
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select 
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg pr-8"
              >
                <option value="">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            {/* Condition Filter */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
              <select 
                value={selectedCondition} 
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg pr-8"
              >
                <option value="">All Conditions</option>
                {conditions.map(condition => (
                  <option key={condition} value={condition}>{condition}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={() => {
                setSelectedBrand('');
                setSelectedCategory('');
                setSelectedCondition('');
                setPriceRange('');
              }}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg border hover:shadow-xl transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover object-center rounded-t-xl"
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

                <div className="p-4">
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{product.category}</span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-3 text-sm">{product.brand} {product.model} - {product.capacity}</p>

                  <div className="grid grid-cols-2 gap-1 mb-4">
                    {product.specs.slice(0, 4).map((spec, index) => (
                      <div key={index} className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded">
                        {spec}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="text-xl font-bold text-blue-600">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through ml-2">{product.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Link href={`/product/${product.id}`} className="flex-1">
                      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap text-sm">
                        View Details
                      </button>
                    </Link>
                    <button 
                      className={`px-3 py-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        product.inStock 
                          ? 'bg-green-600 hover:bg-green-700 text-white' 
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                      disabled={!product.inStock}
                    >
                      <i className="ri-shopping-cart-line w-4 h-4 flex items-center justify-center"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-inbox-line w-16 h-16 flex items-center justify-center mx-auto text-gray-400 mb-4"></i>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No products found</h3>
              <p className="text-gray-500">Try adjusting your filters to see more products.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
