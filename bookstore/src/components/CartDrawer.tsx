import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { state, removeItem, updateQuantity, clearCart, closeCart, totalPrice } = useCart();
  const { items, isOpen } = state;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 backdrop-blur-sm"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-stone-100">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-stone-900">
              Your Cart
              {items.length > 0 && (
                <span className="ml-2 text-sm font-normal text-stone-400">
                  ({items.length} {items.length === 1 ? 'item' : 'items'})
                </span>
              )}
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-2 rounded-full hover:bg-stone-100 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-stone-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center gap-4">
              <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-10 h-10 text-stone-300" />
              </div>
              <div>
                <p className="text-stone-600 font-medium">Your cart is empty</p>
                <p className="text-sm text-stone-400 mt-1">Add some books to get started!</p>
              </div>
              <button
                onClick={closeCart}
                className="mt-2 px-6 py-2.5 bg-amber-500 text-white text-sm font-semibold rounded-full hover:bg-amber-600 transition-colors"
              >
                Browse Books
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => (
                <div key={item.book.id} className="flex gap-3 bg-stone-50 rounded-xl p-3">
                  <img
                    src={item.book.cover}
                    alt={item.book.title}
                    className="w-16 h-24 object-cover rounded-lg flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-stone-900 line-clamp-2 leading-snug">
                      {item.book.title}
                    </h4>
                    <p className="text-xs text-stone-500 mt-0.5">{item.book.author}</p>
                    <p className="text-sm font-bold text-amber-600 mt-1">
                      ${(item.book.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      {/* Quantity controls */}
                      <div className="flex items-center gap-1 bg-white border border-stone-200 rounded-full">
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3 text-stone-600" />
                        </button>
                        <span className="w-6 text-center text-sm font-medium text-stone-800">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.book.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-stone-100 transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3 text-stone-600" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.book.id)}
                        className="p-1.5 text-stone-400 hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-stone-100 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">Subtotal</span>
              <span className="font-semibold text-stone-900">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-stone-500">Shipping</span>
              <span className="text-emerald-600 font-medium">Free</span>
            </div>
            <div className="flex items-center justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-amber-600">${totalPrice.toFixed(2)}</span>
            </div>
            <button className="w-full py-3.5 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition-colors flex items-center justify-center gap-2">
              Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={clearCart}
              className="w-full py-2.5 text-sm text-stone-500 hover:text-red-500 transition-colors"
            >
              Clear cart
            </button>
          </div>
        )}
      </div>
    </>
  );
}
