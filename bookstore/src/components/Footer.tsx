import { Link } from 'react-router-dom';
import { BookOpen, Mail, Rss, Globe, GitFork } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-amber-600 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-display text-xl font-bold text-white">PageTurner</span>
            </Link>
            <p className="text-sm text-stone-400 leading-relaxed mb-4">
              Your favorite online bookstore with over 10,000 titles across every genre.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Globe, href: '#' },
                { Icon: GitFork, href: '#' },
                { Icon: Rss, href: '#' },
                { Icon: Mail, href: '#' },
              ].map(({ Icon, href }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className="w-9 h-9 bg-stone-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Shop</h4>
            <ul className="space-y-2">
              {[
                { to: '/catalog', label: 'All Books' },
                { to: '/catalog?filter=bestseller', label: 'Bestsellers' },
                { to: '/catalog?filter=new', label: 'New Arrivals' },
                { to: '/catalog?filter=sale', label: 'Sale' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-stone-400 hover:text-amber-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Help</h4>
            <ul className="space-y-2">
              {['FAQ', 'Shipping Info', 'Returns', 'Order Tracking', 'Contact Us'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-stone-400 hover:text-amber-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2">
              {['About Us', 'Blog', 'Careers', 'Press', 'Privacy Policy'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-stone-400 hover:text-amber-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} PageTurner. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-stone-500">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
