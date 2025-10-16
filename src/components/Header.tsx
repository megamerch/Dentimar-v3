import { Menu, X, MessageCircle, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-md z-50 transition-all">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex-shrink-0 focus:outline-none"
          >
            <img
              src="https://pkjqehndndxsmwsfpvec.supabase.co/storage/v1/object/public/dentimar-files/1760645249330_Weblogo-svg--600px.svg"
              alt="Dentimar Dental Clinic"
              className="h-24 w-auto"
            />
          </button>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-gray-700 hover:text-navy-700 font-medium transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-700 hover:text-navy-700 font-medium transition-colors"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-gray-700 hover:text-navy-700 font-medium transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-700 hover:text-navy-700 font-medium transition-colors"
            >
              Contact Us
            </button>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center w-10 h-10 bg-cyan-500 text-white rounded-full hover:bg-cyan-600 transition-all transform hover:scale-110 shadow-md"
                title="Book Appointment"
              >
                <Calendar className="w-5 h-5" />
              </button>
              <a
                href="https://wa.me/34635803253"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-10 h-10 bg-[#25D366] text-white rounded-full hover:bg-[#20BA5A] transition-all transform hover:scale-110 shadow-md"
                title="WhatsApp"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center justify-center w-10 h-10 bg-cyan-500 text-white rounded-full hover:bg-cyan-600 transition-all transform hover:scale-110 shadow-md"
              title="Book Appointment"
            >
              <Calendar className="w-5 h-5" />
            </button>
            <a
              href="https://wa.me/34635803253"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#25D366] text-white rounded-full hover:bg-[#20BA5A] transition-all transform hover:scale-110 shadow-md"
              title="WhatsApp"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-navy-700"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  setIsMenuOpen(false);
                }}
                className="text-gray-700 hover:text-navy-700 font-medium py-2 text-left"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-gray-700 hover:text-navy-700 font-medium py-2 text-left"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="text-gray-700 hover:text-navy-700 font-medium py-2 text-left"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-gray-700 hover:text-navy-700 font-medium py-2 text-left"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
