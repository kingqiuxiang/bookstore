import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import type { Book } from '../types';
import { useCart } from '../context/CartContext';

interface BookCardProps {
  book: Book;
}

export default function BookCard({ book }: BookCardProps) {
  const { addItem, openCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(book);
    openCart();
  };

  const discount = book.originalPrice
    ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/book/${book.id}`} className="group block">
      <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-stone-100 h-full flex flex-col">
        {/* Cover Image */}
        <div className="relative overflow-hidden bg-stone-100 aspect-[2/3]">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {book.bestseller && (
              <span className="px-2 py-0.5 bg-amber-500 text-white text-xs font-semibold rounded-full">
                Bestseller
              </span>
            )}
            {book.newArrival && (
              <span className="px-2 py-0.5 bg-emerald-500 text-white text-xs font-semibold rounded-full">
                New
              </span>
            )}
            {discount > 0 && (
              <span className="px-2 py-0.5 bg-red-500 text-white text-xs font-semibold rounded-full">
                -{discount}%
              </span>
            )}
          </div>
          {/* Wishlist button */}
          <button
            onClick={e => e.preventDefault()}
            className="absolute top-2 right-2 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
            aria-label="Add to wishlist"
          >
            <Heart className="w-4 h-4 text-stone-500 hover:text-red-500 transition-colors" />
          </button>
          {/* Out of stock overlay */}
          {!book.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-semibold text-sm bg-black/60 px-3 py-1 rounded-full">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          <div className="flex-1">
            <p className="text-xs text-amber-600 font-medium mb-1">{book.genre}</p>
            <h3 className="font-semibold text-stone-900 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-amber-700 transition-colors">
              {book.title}
            </h3>
            <p className="text-xs text-stone-500 mb-2">{book.author}</p>
            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="text-xs font-medium text-stone-700">{book.rating}</span>
              <span className="text-xs text-stone-400">({book.reviewCount.toLocaleString()})</span>
            </div>
          </div>

          {/* Price & CTA */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-lg font-bold text-stone-900">${book.price.toFixed(2)}</span>
              {book.originalPrice && (
                <span className="text-xs text-stone-400 line-through ml-1">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!book.inStock}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                book.inStock
                  ? 'bg-amber-500 text-white hover:bg-amber-600 active:scale-95'
                  : 'bg-stone-100 text-stone-400 cursor-not-allowed'
              }`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
