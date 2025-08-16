'use client';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-['Pacifico'] mb-4">DataStore</h3>
            <p className="text-gray-400 mb-4">
              Your trusted partner for enterprise data storage solutions across major cities in India.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <i className="ri-phone-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-sm">+91 9876543210</span>
              </div>
              <div className="flex items-center">
                <i className="ri-mail-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-sm">support@datastore.com</span>
              </div>
              <div className="flex items-center">
                <i className="ri-map-pin-line mr-2 w-4 h-4 flex items-center justify-center"></i>
                <span className="text-sm">Multiple locations across India</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white cursor-pointer">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white cursor-pointer">Contact</Link></li>
              <li><Link href="/shipping" className="text-gray-400 hover:text-white cursor-pointer">Shipping Info</Link></li>
              <li><Link href="/returns" className="text-gray-400 hover:text-white cursor-pointer">Returns</Link></li>
              <li><Link href="/warranty" className="text-gray-400 hover:text-white cursor-pointer">Warranty</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              <li><Link href="/help" className="text-gray-400 hover:text-white cursor-pointer">Help Center</Link></li>
              <li><Link href="/faq" className="text-gray-400 hover:text-white cursor-pointer">FAQ</Link></li>
              <li><Link href="/track-order" className="text-gray-400 hover:text-white cursor-pointer">Track Order</Link></li>
              <li><Link href="/bulk-orders" className="text-gray-400 hover:text-white cursor-pointer">Bulk Orders</Link></li>
              <li><Link href="/technical-support" className="text-gray-400 hover:text-white cursor-pointer">Technical Support</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              <li><Link href="/installation" className="text-gray-400 hover:text-white cursor-pointer">Installation</Link></li>
              <li><Link href="/maintenance" className="text-gray-400 hover:text-white cursor-pointer">Maintenance</Link></li>
              <li><Link href="/data-recovery" className="text-gray-400 hover:text-white cursor-pointer">Data Recovery</Link></li>
              <li><Link href="/consulting" className="text-gray-400 hover:text-white cursor-pointer">Consulting</Link></li>
              <li><Link href="/enterprise" className="text-gray-400 hover:text-white cursor-pointer">Enterprise Solutions</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Social Media */}
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="text-sm text-gray-400">Follow us:</span>
              <Link href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-facebook-fill w-5 h-5 flex items-center justify-center"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-twitter-fill w-5 h-5 flex items-center justify-center"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-linkedin-fill w-5 h-5 flex items-center justify-center"></i>
              </Link>
              <Link href="#" className="text-gray-400 hover:text-white cursor-pointer">
                <i className="ri-instagram-fill w-5 h-5 flex items-center justify-center"></i>
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-400">We accept:</span>
              <div className="flex items-center space-x-2">
                <div className="bg-white rounded px-2 py-1">
                  <i className="ri-visa-line text-blue-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <i className="ri-mastercard-line text-red-600 w-6 h-6 flex items-center justify-center"></i>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-xs font-bold text-purple-600">UPI</span>
                </div>
                <div className="bg-white rounded px-2 py-1">
                  <span className="text-xs font-bold text-green-600">NET</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-gray-400 text-sm">
              © 2024 DataStore. All rights reserved. | 
              <Link href="/privacy" className="hover:text-white cursor-pointer"> Privacy Policy</Link> | 
              <Link href="/terms" className="hover:text-white cursor-pointer"> Terms of Service</Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}