import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { books, genres } from '../data/books';
import BookCard from '../components/BookCard';

type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
type FilterType = 'all' | 'bestseller' | 'new' | 'sale';

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedGenre, setSelectedGenre] = useState(searchParams.get('genre') || '');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [filterType, setFilterType] = useState<FilterType>(
    (searchParams.get('filter') as FilterType) || 'all'
  );
  const [showFilters, setShowFilters] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);

  useEffect(() => {
    const search = searchParams.get('search');
    const genre = searchParams.get('genre');
    const filter = searchParams.get('filter') as FilterType;
    if (search) setSearchQuery(search);
    if (genre) setSelectedGenre(genre);
    if (filter) setFilterType(filter);
  }, [searchParams]);

  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        b =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.genre.toLowerCase().includes(q)
      );
    }

    if (selectedGenre) {
      result = result.filter(b => b.genre === selectedGenre);
    }

    if (filterType === 'bestseller') result = result.filter(b => b.bestseller);
    if (filterType === 'new') result = result.filter(b => b.newArrival);
    if (filterType === 'sale') result = result.filter(b => b.originalPrice);

    result = result.filter(b => b.price >= priceRange[0] && b.price <= priceRange[1]);

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        result.sort((a, b) => b.publishedYear - a.publishedYear);
        break;
      default:
        result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return result;
  }, [searchQuery, selectedGenre, sortBy, filterType, priceRange]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedGenre('');
    setFilterType('all');
    setPriceRange([0, 50]);
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || selectedGenre || filterType !== 'all' || priceRange[0] > 0 || priceRange[1] < 50;

  const filterButtons: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'All Books' },
    { key: 'bestseller', label: 'Bestsellers' },
    { key: 'new', label: 'New Arrivals' },
    { key: 'sale', label: 'On Sale' },
  ];

  return (
    <main className="min-h-screen bg-stone-50 pt-16">
      {/* Page Header */}
      <div className="bg-white border-b border-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <h1 className="font-display text-4xl font-bold text-stone-900 mb-2">Book Catalog</h1>
          <p className="text-stone-500">
            {filteredBooks.length} book{filteredBooks.length !== 1 ? 's' : ''} available
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search by title, author, or genre..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-amber-400 text-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort */}
          <div className="relative">
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as SortOption)}
              className="appearance-none pl-4 pr-9 py-3 rounded-xl border border-stone-200 bg-white focus:outline-none focus:border-amber-400 text-sm text-stone-700 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>

          {/* Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
              showFilters
                ? 'bg-amber-500 border-amber-500 text-white'
                : 'border-stone-200 bg-white text-stone-700 hover:border-amber-400'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-red-500 rounded-full" />
            )}
          </button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="bg-white rounded-2xl border border-stone-100 p-6 mb-6 shadow-sm">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Filter Buttons */}
              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">Show</p>
                <div className="flex flex-wrap gap-2">
                  {filterButtons.map(btn => (
                    <button
                      key={btn.key}
                      onClick={() => setFilterType(btn.key)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        filterType === btn.key
                          ? 'bg-amber-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Genre Filter */}
              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">Genre</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedGenre('')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      !selectedGenre ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    All
                  </button>
                  {genres.map(genre => (
                    <button
                      key={genre}
                      onClick={() => setSelectedGenre(genre === selectedGenre ? '' : genre)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedGenre === genre
                          ? 'bg-amber-500 text-white'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div>
                <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-3">
                  Price: ${priceRange[0]} – ${priceRange[1]}
                </p>
                <input
                  type="range"
                  min={0}
                  max={50}
                  step={1}
                  value={priceRange[1]}
                  onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full accent-amber-500"
                />
                <div className="flex justify-between text-xs text-stone-400 mt-1">
                  <span>$0</span>
                  <span>$50</span>
                </div>
              </div>
            </div>

            {hasActiveFilters && (
              <div className="mt-4 pt-4 border-t border-stone-100">
                <button
                  onClick={clearFilters}
                  className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        )}

        {/* Quick Filter Pills */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {filterButtons.map(btn => (
            <button
              key={btn.key}
              onClick={() => setFilterType(btn.key)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filterType === btn.key
                  ? 'bg-stone-900 text-white'
                  : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Book Grid */}
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p className="text-5xl mb-4">📚</p>
            <h3 className="text-xl font-semibold text-stone-800 mb-2">No books found</h3>
            <p className="text-stone-500 mb-6">Try adjusting your search or filters</p>
            <button
              onClick={clearFilters}
              className="px-6 py-2.5 bg-amber-500 text-white font-semibold rounded-full hover:bg-amber-600 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
