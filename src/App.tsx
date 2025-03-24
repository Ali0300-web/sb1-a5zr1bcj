import React from 'react';
import { Toaster } from 'react-hot-toast';
import { SearchTabs } from './components/SearchTabs';
import { SearchForm } from './components/SearchForm';
import { PopularDestinations } from './components/PopularDestinations';
import { Compass, Phone, Shield } from 'lucide-react';

const features = [
  {
    icon: Compass,
    title: 'Smart Travel Planning',
    description: 'Find the best routes and accommodations tailored to your preferences.'
  },
  {
    icon: Shield,
    title: 'Secure Booking',
    description: 'Your payments and personal information are always protected.'
  },
  {
    icon: Phone,
    title: '24/7 Support',
    description: 'Our travel experts are here to help you anytime, anywhere.'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-blue-700 pb-32 pt-16">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Travel Smarter, Journey Better
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
              Book flights, trains, hotels, and cabs all in one place. Get the best deals and travel with confidence.
            </p>
          </div>
        </div>
      </div>

      {/* Search Section */}
      <div className="relative z-10 mx-auto -mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-white/80 backdrop-blur-xl p-4 shadow-lg">
          <SearchTabs />
          <div className="mt-4">
            <SearchForm />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Features */}
        <div className="mt-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center">
                  <feature.icon className="h-6 w-6 text-blue-600" />
                  <h3 className="ml-3 text-lg font-medium text-gray-900">{feature.title}</h3>
                </div>
                <p className="mt-2 text-gray-500">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Destinations */}
        <PopularDestinations />
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-24">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">About Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Our Story</li>
                <li>Careers</li>
                <li>Press Center</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Safety Information</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
                <li>Cookie Policy</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Facebook</li>
                <li>Twitter</li>
                <li>Instagram</li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; 2025 Travel Booking. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;