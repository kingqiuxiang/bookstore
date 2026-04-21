import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Sparkles, BookOpen } from 'lucide-react';
import { books } from '../data/books';
import BookCard from '../components/BookCard';

export default function HomePage() {
  const featured = books.filter(b => b.featured);
  const bestsellers = books.filter(b => b.bestseller);
  const newArrivals = books.filter(b => b.newArrival);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-amber-900 text-white overflow-hidden min-h-[85vh] flex items-center">
        {/* Background pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 grid lg:grid-cols-2 gap-12 items-center w-full">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-500/20 border border-amber-500/30 rounded-full text-amber-300 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Discover your next great read
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Books That
              <span className="block text-amber-400">Change Lives</span>
            </h1>
            <p className="text-stone-300 text-lg leading-relaxed mb-8 max-w-md">
              Explore thousands of hand-picked books across every genre. From timeless classics to modern bestsellers — your next adventure begins here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-8 py-4 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition-all hover:shadow-lg hover:shadow-amber-500/30 active:scale-95"
              >
                Browse Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#bestsellers"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all border border-white/20"
              >
                Bestsellers
                <TrendingUp className="w-4 h-4" />
              </a>
            </div>
            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-white/10">
              {[
                { value: '10,000+', label: 'Books' },
                { value: '500+', label: 'Authors' },
                { value: '4.8★', label: 'Avg Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-amber-400">{stat.value}</p>
                  <p className="text-sm text-stone-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Books Collage */}
          <div className="hidden lg:block relative h-[500px]">
            {featured.slice(0, 3).map((book, i) => (
              <Link
                key={book.id}
                to={`/book/${book.id}`}
                className={`absolute transition-all hover:scale-105 hover:z-20 ${
                  i === 0
                    ? 'top-0 left-1/2 -translate-x-1/2 w-44 rotate-[-3deg]'
                    : i === 1
                    ? 'top-16 right-8 w-36 rotate-[5deg] z-10'
                    : 'bottom-0 left-8 w-36 rotate-[-5deg]'
                }`}
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full aspect-[2/3] object-cover rounded-xl shadow-2xl"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="bg-amber-50 border-y border-amber-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { icon: '📦', title: 'Free Shipping', desc: 'On orders over $25' },
              { icon: '↩️', title: 'Easy Returns', desc: '30-day return policy' },
              { icon: '🔒', title: 'Secure Payment', desc: '100% protected' },
              { icon: '⚡', title: 'Fast Delivery', desc: '2-3 business days' },
            ].map(f => (
              <div key={f.title} className="flex flex-col items-center gap-1">
                <span className="text-2xl">{f.icon}</span>
                <p className="text-sm font-semibold text-stone-800">{f.title}</p>
                <p className="text-xs text-stone-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">Editor's Picks</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">Featured Books</h2>
            </div>
            <Link
              to="/catalog"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {featured.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Up to 40% Off Selected Titles
          </h2>
          <p className="text-amber-100 text-lg mb-8 max-w-xl mx-auto">
            Limited time offer on hundreds of amazing books. Don't miss out on your next favorite read.
          </p>
          <Link
            to="/catalog?filter=sale"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-amber-700 font-bold rounded-full hover:bg-amber-50 transition-all active:scale-95 shadow-lg"
          >
            Shop the Sale
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Bestsellers */}
      <section id="bestsellers" className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-amber-600" />
                <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider">Top Sellers</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">Bestsellers</h2>
            </div>
            <Link
              to="/catalog?filter=bestseller"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestsellers.slice(0, 4).map((book, idx) => (
              <div key={book.id} className="relative">
                <div className="absolute -top-3 -left-3 z-10 w-8 h-8 bg-amber-500 text-white text-sm font-bold rounded-full flex items-center justify-center shadow-md">
                  #{idx + 1}
                </div>
                <BookCard book={book} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <p className="text-emerald-600 text-sm font-semibold uppercase tracking-wider">Fresh In</p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">New Arrivals</h2>
            </div>
            <Link
              to="/catalog?filter=new"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {newArrivals.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      {/* Genre Categories */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">Explore</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900">Browse by Genre</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {[
              { name: 'Fiction', emoji: '📖', color: 'from-violet-500 to-purple-600' },
              { name: 'Science Fiction', emoji: '🚀', color: 'from-blue-500 to-cyan-600' },
              { name: 'Self-Help', emoji: '🌟', color: 'from-amber-500 to-orange-600' },
              { name: 'Mystery', emoji: '🔍', color: 'from-slate-600 to-gray-700' },
              { name: 'Fantasy', emoji: '🐉', color: 'from-emerald-500 to-teal-600' },
              { name: 'Memoir', emoji: '✍️', color: 'from-rose-500 to-pink-600' },
              { name: 'Historical Fiction', emoji: '🏛️', color: 'from-yellow-600 to-amber-700' },
              { name: 'Non-Fiction', emoji: '🧠', color: 'from-indigo-500 to-blue-600' },
            ].map(genre => (
              <Link
                key={genre.name}
                to={`/catalog?genre=${encodeURIComponent(genre.name)}`}
                className={`relative overflow-hidden bg-gradient-to-br ${genre.color} rounded-2xl p-6 text-white text-center hover:scale-105 transition-transform active:scale-100 shadow-sm hover:shadow-lg`}
              >
                <div className="text-3xl mb-2">{genre.emoji}</div>
                <p className="font-semibold text-sm">{genre.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 bg-stone-900 text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <BookOpen className="w-12 h-12 text-amber-400 mx-auto mb-4" />
          <h2 className="font-display text-3xl font-bold mb-3">Stay in the Story</h2>
          <p className="text-stone-400 mb-8">
            Get weekly book recommendations, exclusive deals, and reading lists curated just for you.
          </p>
          <form
            onSubmit={e => e.preventDefault()}
            className="flex gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full bg-stone-800 border border-stone-700 text-white placeholder-stone-500 focus:outline-none focus:border-amber-500 text-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-400 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
