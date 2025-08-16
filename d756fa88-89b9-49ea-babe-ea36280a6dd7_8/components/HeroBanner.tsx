'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      city: 'Chennai',
      image: 'https://readdy.ai/api/search-image?query=Modern%20data%20center%20server%20room%20with%20Chennai%20skyline%20visible%20through%20windows%2C%20professional%20technology%20infrastructure%20with%20blue%20LED%20lighting%2C%20clean%20organized%20server%20racks%2C%20sleek%20modern%20design%2C%20city%20lights%20in%20background&width=1200&height=500&seq=hero-chennai&orientation=landscape',
      title: 'Enterprise Storage Solutions in Chennai',
      subtitle: 'High-performance SSDs, HDDs, and NAS systems for Tamil Nadu businesses'
    },
    {
      city: 'Bangalore',
      image: 'https://readdy.ai/api/search-image?query=High-tech%20data%20storage%20facility%20with%20Bangalore%20IT%20hub%20cityscape%20backdrop%2C%20modern%20server%20infrastructure%20with%20purple%20accent%20lighting%2C%20sophisticated%20technology%20setup%2C%20urban%20tech%20environment&width=1200&height=500&seq=hero-bangalore&orientation=landscape',
      title: 'Tech Capital Storage Hub - Bangalore',
      subtitle: 'Premium data storage solutions for India\'s Silicon Valley'
    },
    {
      city: 'Hyderabad',
      image: 'https://readdy.ai/api/search-image?query=Cutting-edge%20storage%20technology%20center%20with%20Hyderabad%20HITEC%20City%20skyline%2C%20modern%20data%20infrastructure%20with%20green%20accent%20lighting%2C%20professional%20server%20environment%2C%20corporate%20tech%20district%20background&width=1200&height=500&seq=hero-hyderabad&orientation=landscape',
      title: 'Next-Gen Storage in Hyderabad',
      subtitle: 'Advanced storage systems for Cyberabad\'s growing IT sector'
    },
    {
      city: 'Pune',
      image: 'https://readdy.ai/api/search-image?query=State-of-the-art%20data%20storage%20warehouse%20with%20Pune%20tech%20park%20skyline%2C%20modern%20server%20technology%20with%20orange%20accent%20lighting%2C%20clean%20professional%20setup%2C%20IT%20corridor%20cityscape%20background&width=1200&height=500&seq=hero-pune&orientation=landscape',
      title: 'Reliable Storage Solutions in Pune',
      subtitle: 'Trusted data storage for Maharashtra\'s IT hub'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative h-[500px] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="w-full h-full bg-cover bg-center relative"
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            <div className="container mx-auto px-4 h-full flex items-center relative z-10">
              <div className="text-white max-w-2xl">
                <h1 className="text-5xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl mb-8 text-gray-200">{slide.subtitle}</p>
                <div className="flex space-x-4">
                  <Link href={`/city/${slide.city.toLowerCase()}`}>
                    <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
                      Shop {slide.city}
                    </button>
                  </Link>
                  <Link href="/data-storage">
                    <button className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-3 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap">
                      Browse All Products
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors cursor-pointer ${
              index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
            }`}
          />
        ))}
      </div>

      {/* Navigation arrows */}
      <button
        onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-blue-300 cursor-pointer"
      >
        <i className="ri-arrow-left-s-line w-8 h-8 flex items-center justify-center"></i>
      </button>
      <button
        onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-blue-300 cursor-pointer"
      >
        <i className="ri-arrow-right-s-line w-8 h-8 flex items-center justify-center"></i>
      </button>
    </div>
  );
}