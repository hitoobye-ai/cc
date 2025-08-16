'use client';
import Link from 'next/link';

export default function ShopByCity() {
  const cities = [
    {
      name: 'Chennai',
      image: 'https://readdy.ai/api/search-image?query=Chennai%20Marina%20Beach%20with%20modern%20IT%20towers%20in%20background%2C%20vibrant%20Tamil%20Nadu%20cultural%20elements%2C%20warm%20golden%20lighting%2C%20bustling%20tech%20city%20atmosphere%2C%20coastal%20metropolis&width=400&height=300&seq=city-chennai&orientation=landscape',
      products: '2,500+ Products',
      specialty: 'Enterprise Solutions'
    },
    {
      name: 'Bangalore',
      image: 'https://readdy.ai/api/search-image?query=Bangalore%20Whitefield%20tech%20park%20with%20modern%20glass%20buildings%2C%20Silicon%20Valley%20of%20India%20atmosphere%2C%20lush%20green%20gardens%2C%20innovative%20technology%20hub%20environment&width=400&height=300&seq=city-bangalore&orientation=landscape',
      products: '3,200+ Products',
      specialty: 'Latest Tech'
    },
    {
      name: 'Hyderabad',
      image: 'https://readdy.ai/api/search-image?query=Hyderabad%20HITEC%20City%20modern%20skyscrapers%2C%20futuristic%20Cyberabad%20landscape%2C%20traditional%20Charminar%20heritage%20blend%20with%20tech%20towers%2C%20purple%20sunset%20lighting&width=400&height=300&seq=city-hyderabad&orientation=landscape',
      products: '2,800+ Products',
      specialty: 'Cloud Storage'
    },
    {
      name: 'Pune',
      image: 'https://readdy.ai/api/search-image?query=Pune%20IT%20corridor%20with%20modern%20tech%20campuses%2C%20Sahyadri%20hills%20in%20background%2C%20educational%20hub%20atmosphere%2C%20vibrant%20Maharashtra%20culture%20meets%20technology&width=400&height=300&seq=city-pune&orientation=landscape',
      products: '2,100+ Products',
      specialty: 'Server Solutions'
    },
    {
      name: 'Mumbai',
      image: 'https://readdy.ai/api/search-image?query=Mumbai%20BKC%20business%20district%20with%20towering%20skyscrapers%2C%20financial%20capital%20energy%2C%20bustling%20commercial%20hub%2C%20Arabian%20Sea%20coastline%2C%20modern%20architecture&width=400&height=300&seq=city-mumbai&orientation=landscape',
      products: '2,900+ Products',
      specialty: 'Financial Systems'
    },
    {
      name: 'Delhi',
      image: 'https://readdy.ai/api/search-image?query=Delhi%20Connaught%20Place%20with%20modern%20tech%20offices%2C%20national%20capital%20infrastructure%2C%20blend%20of%20historical%20and%20contemporary%20architecture%2C%20wide%20tree-lined%20avenues&width=400&height=300&seq=city-delhi&orientation=landscape',
      products: '2,400+ Products',
      specialty: 'Government Solutions'
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Shop by City</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find the best data storage solutions in your city. We serve major tech hubs across India with localized inventory and support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cities.map((city) => (
            <Link key={city.name} href={`/city/${city.name.toLowerCase()}`}>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer group">
                <div className="relative h-48">
                  <img
                    src={city.image}
                    alt={`${city.name} cityscape`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-2xl font-bold">{city.name}</h3>
                    <p className="text-blue-200">{city.specialty}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-gray-800">{city.products}</span>
                    <div className="flex items-center text-blue-600 group-hover:text-blue-700">
                      <span className="mr-2 font-medium">Shop Now</span>
                      <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center"></i>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}