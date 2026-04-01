import { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { books, categories } from '../data/books.js'
import BookCard from '../components/BookCard.jsx'
import './BookListing.css'

const SORT_OPTIONS = [
  { value: 'default', label: 'Default Sorting' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'title', label: 'Title A-Z' }
]

const PAGE_SIZE = 8

export default function BookListing() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [sortBy, setSortBy] = useState('default')
  const [priceRange, setPriceRange] = useState([0, 60])
  const [currentPage, setCurrentPage] = useState(1)

  const searchQuery = searchParams.get('search') || ''
  const categoryFilter = searchParams.get('category') || ''

  const [selectedCategories, setSelectedCategories] = useState(
    categoryFilter ? [categoryFilter] : []
  )
  const [selectedRating, setSelectedRating] = useState(0)

  useEffect(() => {
    if (categoryFilter && !selectedCategories.includes(categoryFilter)) {
      setSelectedCategories([categoryFilter])
    }
  }, [categoryFilter])

  useEffect(() => {
    setCurrentPage(1)
  }, [searchQuery, selectedCategories, selectedRating, priceRange, sortBy])

  const filteredBooks = useMemo(() => {
    let result = [...books]

    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      result = result.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      )
    }

    if (selectedCategories.length > 0) {
      result = result.filter(b => selectedCategories.includes(b.category))
    }

    if (selectedRating > 0) {
      result = result.filter(b => b.rating >= selectedRating)
    }

    result = result.filter(b => b.price >= priceRange[0] && b.price <= priceRange[1])

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break
      case 'price-desc': result.sort((a, b) => b.price - a.price); break
      case 'rating': result.sort((a, b) => b.rating - a.rating); break
      case 'title': result.sort((a, b) => a.title.localeCompare(b.title)); break
    }

    return result
  }, [searchQuery, selectedCategories, selectedRating, priceRange, sortBy])

  const totalPages = Math.ceil(filteredBooks.length / PAGE_SIZE)
  const paginatedBooks = filteredBooks.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const toggleCategory = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    )
  }

  const clearFilters = () => {
    setSelectedCategories([])
    setSelectedRating(0)
    setPriceRange([0, 60])
    setSortBy('default')
    setSearchParams({})
  }

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <h1>Book Shop</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>›</span>
            <span>Shop</span>
            {searchQuery && <><span>›</span><span>"{searchQuery}"</span></>}
          </div>
        </div>
      </div>

      <div className="container listing-layout">
        {/* Sidebar */}
        <aside className="listing-sidebar">
          <div className="sidebar-section">
            <h3>Search</h3>
            <form onSubmit={e => { e.preventDefault(); const v = e.target.q.value; if (v) setSearchParams({ search: v }); else setSearchParams({}) }}>
              <div className="sidebar-search">
                <input name="q" defaultValue={searchQuery} placeholder="Search books..." />
                <button type="submit">🔍</button>
              </div>
            </form>
          </div>

          <div className="sidebar-section">
            <h3>Categories</h3>
            {categories.map(cat => (
              <label key={cat.id} className="filter-option">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.name)}
                  onChange={() => toggleCategory(cat.name)}
                />
                <span>{cat.name}</span>
                <span className="filter-count">{cat.count}</span>
              </label>
            ))}
          </div>

          <div className="sidebar-section">
            <h3>Product Status</h3>
            {['bestseller', 'new', 'featured'].map(status => (
              <label key={status} className="filter-option">
                <input type="checkbox" onChange={() => {}} />
                <span className={`badge badge-${status}`}>
                  {status === 'bestseller' ? 'Best Seller' : status === 'new' ? 'New Arrival' : 'Featured'}
                </span>
              </label>
            ))}
          </div>

          <div className="sidebar-section">
            <h3>Filter By Price</h3>
            <div className="price-range">
              <input
                type="range"
                min="0"
                max="60"
                value={priceRange[1]}
                onChange={e => setPriceRange([priceRange[0], Number(e.target.value)])}
              />
              <div className="price-labels">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}</span>
              </div>
            </div>
          </div>

          <div className="sidebar-section">
            <h3>By Review</h3>
            {[4, 3, 2, 1].map(r => (
              <label key={r} className="filter-option">
                <input
                  type="radio"
                  name="rating"
                  checked={selectedRating === r}
                  onChange={() => setSelectedRating(r)}
                />
                <span className="rating-stars">
                  {'★'.repeat(r)}{'☆'.repeat(5 - r)}
                </span>
                <span className="filter-count">& up</span>
              </label>
            ))}
            {selectedRating > 0 && (
              <button className="clear-filter-btn" onClick={() => setSelectedRating(0)}>Clear</button>
            )}
          </div>

          {(selectedCategories.length > 0 || selectedRating > 0 || searchQuery) && (
            <button className="btn btn-outline clear-all-btn" onClick={clearFilters}>
              Clear All Filters
            </button>
          )}
        </aside>

        {/* Main */}
        <div className="listing-main">
          <div className="listing-toolbar">
            <p className="results-count">
              Showing <strong>{Math.min((currentPage - 1) * PAGE_SIZE + 1, filteredBooks.length)}-{Math.min(currentPage * PAGE_SIZE, filteredBooks.length)}</strong> of <strong>{filteredBooks.length}</strong> results
              {searchQuery && <> for "<em>{searchQuery}</em>"</>}
            </p>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
              {SORT_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {paginatedBooks.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">📚</div>
              <h3>No books found</h3>
              <p>Try adjusting your search or filters.</p>
              <button className="btn btn-primary" onClick={clearFilters}>Clear Filters</button>
            </div>
          ) : (
            <div className="listing-grid">
              {paginatedBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                <button
                  key={page}
                  className={`page-btn ${currentPage === page ? 'active' : ''}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ))}
              <button
                className="page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
