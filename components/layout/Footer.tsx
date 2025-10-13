import { Twitter, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold text-blue-500 mb-4 italic">
              CandyStream
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Your ultimate destination for downloading content from multiple platforms with ease and speed.
            </p>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  YouTube Downloader
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  Instagram Downloader
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  Global Downloader
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  SMS and Call Bomber
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  Tools
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-slate-400 hover:text-blue-400 transition-colors duration-200 text-sm block"
                >
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Section */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-sm text-slate-500">
            © 2025 CandyStream. All rights reserved.
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-500">Powered by</span>
            <button className="flex items-center space-x-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors duration-200">
              <svg
                className="w-5 h-5 text-emerald-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                <path d="M10 17l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" fill="white"/>
              </svg>
              <span className="text-sm text-white font-medium">Talk with Us</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
