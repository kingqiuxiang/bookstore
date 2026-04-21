import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Star, ShoppingCart, Heart, BookOpen,
  Calendar, Hash, Award, Share2, CheckCircle,
} from 'lucide-react';
import { books } from '../data/books';
import { useCart } from '../context/CartContext';
import BookCard from '../components/BookCard';

export default function BookDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);

  const book = books.find(b => b.id === id);
  const relatedBooks = books
    .filter(b => b.id !== id && b.genre === book?.genre)
    .slice(0, 4);

  if (!book) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="text-5xl mb-4">📚</p>
          <h2 className="text-2xl font-bold text-stone-800 mb-2">Book not found</h2>
          <p className="text-stone-500 mb-6">This book doesn't seem to exist.</p>
          <Link
            to="/catalog"
            className="px-6 py-2.5 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      </div>
    );
  }

  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    addItem(book);
    setAdded(true);
    openCart();
    setTimeout(() => setAdded(false), 2000);
  };

  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(book.rating));

  return (
    <main className="min-h-screen bg-stone-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-stone-500 hover:text-stone-800 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back
        </button>

        {/* Main Layout */}
        <div className="grid lg:grid-cols-[320px_1fr] gap-10 lg:gap-16">
          {/* Left: Cover */}
          <div className="flex flex-col items-center lg:items-start gap-4">
            <div className="relative w-64 lg:w-full max-w-xs">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full aspect-[2/3] object-cover rounded-2xl shadow-2xl"
              />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                {book.bestseller && (
                  <span className="px-2.5 py-0.5 bg-amber-500 text-white text-xs font-semibold rounded-full shadow">
                    Bestseller
                  </span>
                )}
                {book.newArrival && (
                  <span className="px-2.5 py-0.5 bg-emerald-500 text-white text-xs font-semibold rounded-full shadow">
                    New
                  </span>
                )}
                {discount > 0 && (
                  <span className="px-2.5 py-0.5 bg-red-500 text-white text-xs font-semibold rounded-full shadow">
                    -{discount}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="w-full max-w-xs space-y-3">
              <button
                onClick={handleAddToCart}
                disabled={!book.inStock}
                className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                  added
                    ? 'bg-emerald-500 text-white'
                    : book.inStock
                    ? 'bg-amber-500 text-white hover:bg-amber-600 active:scale-95 shadow-md hover:shadow-amber-200'
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }`}
              >
                {added ? (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    {book.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </>
                )}
              </button>
              <div className="flex gap-3">
                <button className="flex-1 py-3 rounded-xl border-2 border-stone-200 text-stone-600 hover:border-red-400 hover:text-red-500 transition-all flex items-center justify-center gap-2 font-medium text-sm">
                  <Heart className="w-4 h-4" />
                  Wishlist
                </button>
                <button className="flex-1 py-3 rounded-xl border-2 border-stone-200 text-stone-600 hover:border-stone-400 transition-all flex items-center justify-center gap-2 font-medium text-sm">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>

            {/* Book Details Card */}
            <div className="w-full max-w-xs bg-white rounded-2xl border border-stone-100 p-4 shadow-sm space-y-3">
              {[
                { icon: BookOpen, label: 'Pages', value: book.pages.toLocaleString() },
                { icon: Calendar, label: 'Published', value: book.publishedYear.toString() },
                { icon: Hash, label: 'ISBN', value: book.isbn },
                { icon: Award, label: 'Genre', value: book.genre },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-stone-500">
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </div>
                  <span className="text-stone-800 font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Details */}
          <div>
            <p className="text-amber-600 text-sm font-semibold uppercase tracking-wider mb-2">
              {book.genre}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-stone-900 leading-tight mb-2">
              {book.title}
            </h1>
            <p className="text-xl text-stone-500 mb-5">by {book.author}</p>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-0.5">
                {stars.map((filled, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${filled ? 'text-amber-400 fill-amber-400' : 'text-stone-200 fill-stone-200'}`}
                  />
                ))}
              </div>
              <span className="text-lg font-bold text-stone-800">{book.rating}</span>
              <span className="text-stone-400 text-sm">
                {book.reviewCount.toLocaleString()} reviews
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8 pb-8 border-b border-stone-100">
              <span className="text-4xl font-bold text-stone-900">${book.price.toFixed(2)}</span>
              {book.originalPrice && (
                <>
                  <span className="text-xl text-stone-400 line-through">
                    ${book.originalPrice.toFixed(2)}
                  </span>
                  <span className="px-2.5 py-0.5 bg-red-50 text-red-600 text-sm font-semibold rounded-full">
                    Save ${(book.originalPrice - book.price).toFixed(2)}
                  </span>
                </>
              )}
              {!book.inStock && (
                <span className="px-3 py-1 bg-stone-100 text-stone-500 text-sm font-medium rounded-full">
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-10">
              <h2 className="font-semibold text-stone-900 text-lg mb-3">About this book</h2>
              <p className="text-stone-600 leading-relaxed text-base">{book.description}</p>
            </div>

            {/* Shipping Info */}
            <div className="bg-amber-50 rounded-2xl p-5 space-y-3">
              {[
                { emoji: '🚚', title: 'Free Shipping', desc: 'On orders over $25' },
                { emoji: '↩️', title: 'Easy Returns', desc: '30-day return window' },
                { emoji: '🔒', title: 'Secure Checkout', desc: 'SSL encrypted payment' },
              ].map(item => (
                <div key={item.title} className="flex items-center gap-3">
                  <span className="text-xl">{item.emoji}</span>
                  <div>
                    <p className="text-sm font-semibold text-stone-800">{item.title}</p>
                    <p className="text-xs text-stone-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-2xl font-bold text-stone-900 mb-8">
              You might also like
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
              {relatedBooks.map(b => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
