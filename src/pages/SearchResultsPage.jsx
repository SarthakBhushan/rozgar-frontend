import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Building2, ImageOff, MapPin, Package, Search, SlidersHorizontal, Sparkles, X } from 'lucide-react'
import { useBrowseCatalog, useCategories, useSearchCatalog } from '../hooks/useApi'
import { formatCurrency } from '../lib/utils'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'

function SearchProductCard({ item }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-navy-700 hover:shadow-lg transition-all group flex flex-col justify-between">
      <div>
        <Link to={`/products/${item.id}`} className="block relative aspect-[16/10] bg-gray-50 border-b border-gray-100 overflow-hidden flex items-center justify-center">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
          ) : (
            <ImageOff className="w-7 h-7 text-gray-300" />
          )}
          {item.itemType && (
            <span className="absolute top-3 left-3 bg-navy-900/85 text-white text-[10px] font-bold px-2 py-0.5 rounded">
              {item.itemType}
            </span>
          )}
        </Link>

        <div className="p-4 sm:p-5">
          <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
            <span className="font-semibold text-navy-700 truncate">
              {item.category?.name || 'Catalog'}
            </span>
            {item.minOrderQuantity != null && (
              <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[11px] font-medium flex-shrink-0">
                MOQ: {item.minOrderQuantity}
              </span>
            )}
          </div>

          <Link to={`/products/${item.id}`} className="block text-base font-bold text-gray-900 mb-3 line-clamp-1 group-hover:text-navy-700 transition-colors">
            {item.name}
          </Link>

          <div className="bg-warm rounded-xl p-3 border border-gray-100 mb-3 flex items-baseline justify-between">
            <div>
              <span className="text-[11px] text-gray-500 block">Rate</span>
              <span className="text-base font-extrabold text-gray-900">
                {formatCurrency(item.pricePerUnit)}
                <span className="text-xs font-normal text-gray-500">/{item.unit}</span>
              </span>
            </div>
            <span className="text-[11px] text-green-700 font-semibold bg-green-50 px-2 py-0.5 rounded">
              Verified
            </span>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
            <span className="inline-flex items-center gap-1 font-semibold text-gray-800 truncate">
              <Building2 className="w-3.5 h-3.5 text-navy-700 flex-shrink-0" />
              {item.businessName || 'Verified Seller'}
            </span>
            {item.businessCity && (
              <span className="inline-flex items-center gap-0.5 text-gray-500 flex-shrink-0">
                <MapPin className="w-3 h-3" />
                {item.businessCity}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="px-4 sm:px-5 pb-4 grid grid-cols-2 gap-2">
        <Link
          to={`/products/${item.id}`}
          className="text-center py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold transition-colors"
        >
          View Product
        </Link>
        {item.businessId ? (
          <Link
            to={`/businesses/${item.businessId}`}
            className="text-center py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors"
          >
            View Seller
          </Link>
        ) : (
          <Link
            to="/rfq/post"
            className="text-center py-2 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold transition-colors"
          >
            Get Quote
          </Link>
        )}
      </div>
    </div>
  )
}

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const q = (searchParams.get('q') || '').trim()
  const typeParam = searchParams.get('type') || ''
  const categoryIdParam = searchParams.get('categoryId') || ''
  const cityParam = searchParams.get('city') || ''
  const minPriceParam = searchParams.get('minPrice') || ''
  const maxPriceParam = searchParams.get('maxPrice') || ''
  const page = Number(searchParams.get('page') || 0)

  const [queryInput, setQueryInput] = useState(q)
  const [cityInput, setCityInput] = useState(cityParam)
  const [minPriceInput, setMinPriceInput] = useState(minPriceParam)
  const [maxPriceInput, setMaxPriceInput] = useState(maxPriceParam)

  useEffect(() => {
    setQueryInput(q)
    setCityInput(cityParam)
    setMinPriceInput(minPriceParam)
    setMaxPriceInput(maxPriceParam)
  }, [q, cityParam, minPriceParam, maxPriceParam])

  const { data: categories } = useCategories()
  const isSearching = Boolean(q)

  const { data: searchData, isLoading: searchLoading } = useSearchCatalog(
    {
      q,
      type: typeParam || undefined,
      categoryId: categoryIdParam ? Number(categoryIdParam) : undefined,
      city: cityParam || undefined,
      minPrice: minPriceParam || undefined,
      maxPrice: maxPriceParam || undefined,
      page,
      size: 12,
    },
    isSearching
  )

  const { data: browseData, isLoading: browseLoading } = useBrowseCatalog(
    {
      type: typeParam || undefined,
      categoryId: categoryIdParam ? Number(categoryIdParam) : undefined,
      page,
      size: 12,
    },
    !isSearching
  )

  const results = isSearching ? searchData?.items : browseData
  const isLoading = isSearching ? searchLoading : browseLoading
  const expandedKeywords = isSearching ? (searchData?.expandedKeywords || []) : []

  function updateParams(updates, resetPage = true) {
    const next = new URLSearchParams(searchParams)
    Object.entries(updates).forEach(([k, v]) => {
      if (v === null || v === undefined || String(v).trim() === '') {
        next.delete(k)
      } else {
        next.set(k, String(v).trim())
      }
    })
    if (resetPage) next.delete('page')
    setSearchParams(next)
  }

  function handleSearchSubmit(e) {
    e.preventDefault()
    updateParams({ q: queryInput })
  }

  function handleApplySideFilters(e) {
    e.preventDefault()
    updateParams({
      city: cityInput,
      minPrice: minPriceInput,
      maxPrice: maxPriceInput,
    })
  }

  function clearAllFilters() {
    setCityInput('')
    setMinPriceInput('')
    setMaxPriceInput('')
    setSearchParams(q ? { q } : {})
  }

  const totalElements = results?.totalElements ?? results?.content?.length ?? 0
  const totalPages = results?.totalPages ?? 1

  return (
    <div className="bg-warm min-h-screen">
      {/* Top Search Header */}
      <div className="bg-white border-b border-gray-200 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-2xl">
            <div className="flex-1 flex items-center border-2 border-navy-700 rounded-xl overflow-hidden bg-white">
              <Search className="w-4 h-4 text-gray-400 ml-3 flex-shrink-0" />
              <input
                type="text"
                value={queryInput}
                onChange={(e) => setQueryInput(e.target.value)}
                placeholder="Search products, services, or describe what your business needs..."
                className="w-full px-3 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none min-w-0"
              />
            </div>
            <button
              type="submit"
              className="bg-ember-500 hover:bg-ember-600 text-white font-bold text-sm px-5 py-3 rounded-xl transition-colors flex-shrink-0"
            >
              Search
            </button>
          </form>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-gray-600">
              {isLoading ? (
                'Searching suppliers...'
              ) : isSearching ? (
                <>
                  Showing <strong className="text-gray-900">{totalElements}</strong> result{totalElements === 1 ? '' : 's'} for{' '}
                  <strong className="text-navy-700">&ldquo;{q}&rdquo;</strong>
                </>
              ) : (
                <>
                  Showing <strong className="text-gray-900">{totalElements}</strong> active catalog items
                </>
              )}
            </p>
            {(typeParam || categoryIdParam || cityParam || minPriceParam || maxPriceParam) && (
              <button onClick={clearAllFilters} className="text-xs font-semibold text-ember-600 hover:underline">
                Reset filters
              </button>
            )}
          </div>

          {isSearching && expandedKeywords.length > 0 && (
            <div className="mt-3 bg-navy-50 border border-navy-100 rounded-xl px-4 py-2.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-700">
                <Sparkles className="w-3.5 h-3.5 text-ember-500" />
                {searchData?.aiEnhanced ? 'AI matched related terms:' : 'Matched keywords:'}
              </span>
              {expandedKeywords.map(kw => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => updateParams({ q: kw })}
                  className="text-xs bg-white border border-navy-100 hover:border-navy-700 text-navy-700 px-2.5 py-0.5 rounded-full font-medium transition-colors"
                >
                  {kw}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Content: Filters + Results */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-12 gap-7 items-start">

          {/* Sidebar Filters */}
          <aside className="lg:col-span-3 bg-white border border-gray-200 rounded-2xl p-5 space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-gray-900">
                <SlidersHorizontal className="w-4 h-4 text-navy-700" />
                Filters
              </span>
              {q && (
                <button
                  type="button"
                  onClick={() => updateParams({ q: '' })}
                  className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-ember-600"
                >
                  <X className="w-3 h-3" /> Clear query
                </button>
              )}
            </div>

            {/* Type */}
            <div>
              <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Type</div>
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'All', val: '' },
                  { label: 'Products', val: 'PRODUCT' },
                  { label: 'Services', val: 'SERVICE' },
                ].map(t => (
                  <button
                    key={t.label}
                    type="button"
                    onClick={() => updateParams({ type: t.val })}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors ${
                      typeParam === t.val
                        ? 'bg-navy-700 text-white border-navy-700'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-navy-700'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Category */}
            {categories?.length > 0 && (
              <div>
                <div className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2.5">Sector</div>
                <div className="space-y-1.5">
                  <button
                    type="button"
                    onClick={() => updateParams({ categoryId: '' })}
                    className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors ${
                      !categoryIdParam ? 'bg-navy-50 text-navy-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    All Sectors
                  </button>
                  {categories.map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => updateParams({ categoryId: String(c.id) })}
                      className={`w-full text-left text-xs px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                        categoryIdParam === String(c.id)
                          ? 'bg-navy-50 text-navy-700 font-semibold'
                          : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="truncate">{c.name}</span>
                      {c.itemCount != null && <span className="text-gray-400">({c.itemCount})</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* City & Price */}
            <form onSubmit={handleApplySideFilters} className="space-y-4 pt-2 border-t border-gray-100">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Supplier City
                </label>
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="e.g. Surat, Mumbai"
                  className="input py-2 text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                  Price Range (₹)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min="0"
                    value={minPriceInput}
                    onChange={(e) => setMinPriceInput(e.target.value)}
                    placeholder="Min"
                    className="input py-2 text-xs"
                  />
                  <input
                    type="number"
                    min="0"
                    value={maxPriceInput}
                    onChange={(e) => setMaxPriceInput(e.target.value)}
                    placeholder="Max"
                    className="input py-2 text-xs"
                  />
                </div>
              </div>

              <button type="submit" className="w-full py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold transition-colors">
                Apply Filters
              </button>
            </form>
          </aside>

          {/* Results Grid */}
          <div className="lg:col-span-9">
            {isLoading ? (
              <div className="flex justify-center py-20"><Spinner size="lg" /></div>
            ) : !results?.content?.length ? (
              <div className="bg-white border border-gray-200 rounded-2xl p-8">
                <EmptyState
                  icon={<Package className="w-8 h-8 text-gray-300" />}
                  title={isSearching ? `No sellers found for "${q}"` : 'No items match these filters'}
                  description="Try a broader search term, clear filters, or post an RFQ so verified suppliers can quote directly."
                />
                <div className="mt-4 text-center">
                  <Link to="/rfq/post" className="btn-primary inline-block">
                    Post an RFQ instead
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {results.content.map(item => <SearchProductCard key={item.id} item={item} />)}
                </div>

                {totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={page <= 0}
                      onClick={() => updateParams({ page: page - 1 }, false)}
                      className="btn-secondary py-2 px-4 text-xs disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="text-xs text-gray-600">
                      Page {page + 1} of {totalPages}
                    </span>
                    <button
                      type="button"
                      disabled={page + 1 >= totalPages}
                      onClick={() => updateParams({ page: page + 1 }, false)}
                      className="btn-secondary py-2 px-4 text-xs disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}
