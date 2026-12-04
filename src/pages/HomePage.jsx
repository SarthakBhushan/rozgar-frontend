import { ShieldCheck, MessageSquare, TrendingUp, CheckCircle, ChevronDown, Package, ImageOff, Search } from 'lucide-react'
import { useState } from 'react'
import IndiaNetworkAnimation from '../components/home/IndiaNetworkAnimation'
import { Link, useNavigate } from 'react-router-dom'
import { useCategories, useBrowseCatalog } from '../hooks/useApi'
import { formatCurrency } from '../lib/utils'
import Spinner from '../components/ui/Spinner'
import EmptyState from '../components/ui/EmptyState'

const HOW = [
  { step: '01', title: 'Register your business', desc: 'Create a profile with your GST number and business details. Verification takes 24 hours.' },
  { step: '02', title: 'Post what you need', desc: 'Write a requirement (RFQ) — quantity, budget, delivery location. It reaches all matching sellers.' },
  { step: '03', title: 'Get quotes, negotiate', desc: 'Sellers respond with their best price. Chat directly, negotiate, and close the deal.' },
  { step: '04', title: 'Order and pay safely', desc: 'Confirm the order. Payment goes through only after you acknowledge delivery.' },
]

const TESTIMONIALS = [
  { name: 'Ramesh Agarwal', city: 'Surat', business: 'Agarwal Textiles', text: 'Found three reliable fabric suppliers within a week. The GST verification gave us confidence to deal with new parties.', rating: 5 },
  { name: 'Priya Menon', city: 'Coimbatore', business: 'Menon Engineering Works', text: 'Posted an RFQ for CNC machined parts. Got 8 quotes in 2 days. Saved 18% vs our old supplier.', rating: 5 },
  { name: 'Suresh Bhatia', city: 'Ludhiana', business: 'Bhatia Hosiery', text: 'As a seller, we get serious inquiries only. No time-wasters. Orders are proper with documentation.', rating: 4 },
]

const FAQS = [
  { q: 'Is KaroBiz free to use?', a: 'Listing your business and browsing is free. We charge a small platform fee only when a deal is closed.' },
  { q: 'How does business verification work?', a: 'We verify your GST number and PAN with government databases. Most verifications complete within 24 hours.' },
  { q: 'What if I have a dispute with a seller?', a: 'Our team mediates disputes. Payment is held safely and released only after delivery confirmation.' },
  { q: 'Can I use KaroBiz without a registered business?', a: 'Yes — individual buyers can post RFQs without GST. Sellers must be registered businesses.' },
  { q: 'Which cities does KaroBiz operate in?', a: 'All major Indian cities. Our seller network is strongest in Mumbai, Delhi, Surat, Coimbatore, Ludhiana, and Ahmedabad.' },
]

function FAQ({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full flex justify-between items-center py-4 text-left gap-4"
        onClick={() => setOpen(!open)}
      >
        <span className="text-sm font-medium text-gray-900">{q}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="text-sm text-gray-600 pb-4 leading-relaxed">{a}</p>}
    </div>
  )
}

function ProductCard({ item }) {
  return (
    <Link
      to={`/products/${item.id}`}
      className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-navy-700 hover:shadow-lg transition-all group flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[16/10] bg-gray-50 border-b border-gray-100 overflow-hidden flex items-center justify-center">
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
        </div>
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
          <h3 className="text-base font-bold text-gray-900 mb-3 line-clamp-1 group-hover:text-navy-700 transition-colors">
            {item.name}
          </h3>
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
          <p className="text-xs text-gray-500 line-clamp-1">
            <span className="font-semibold text-gray-800">{item.businessName || 'Verified Seller'}</span>
            {item.businessCity ? ` · ${item.businessCity}` : ''}
          </p>
        </div>
      </div>
      <div className="px-4 sm:px-5 pb-4">
        <span className="block w-full text-center py-2 rounded-lg bg-navy-700 group-hover:bg-navy-800 text-white text-xs font-semibold transition-colors">
          View Details →
        </span>
      </div>
    </Link>
  )
}

function MarketplaceSection() {
  const [categoryId, setCategoryId] = useState(null)
  const [itemType, setItemType] = useState(null)
  const { data: categories } = useCategories()
  const { data: products, isLoading } = useBrowseCatalog(
    { categoryId: categoryId || undefined, type: itemType || undefined, size: 9 }
  )

  return (
    <section id="catalog" className="py-14 bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-6 flex-wrap gap-4">
          <div>
            <p className="text-xs font-semibold text-ember-500 uppercase tracking-widest mb-1.5">
              Live Factory Inventory
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-navy-700 tracking-tight">
              Explore products &amp; services
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {[
              { label: 'All', val: null },
              { label: 'Products', val: 'PRODUCT' },
              { label: 'Services', val: 'SERVICE' },
            ].map(t => (
              <button
                key={t.label}
                onClick={() => setItemType(t.val)}
                className={`text-xs font-semibold px-3.5 py-1.5 rounded-full border transition-colors ${
                  itemType === t.val
                    ? 'bg-navy-700 text-white border-navy-700'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-navy-700'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {categories?.length > 0 && (
          <div className="flex items-center gap-2 flex-wrap mb-7">
            <button
              onClick={() => setCategoryId(null)}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-xl border transition-colors ${
                !categoryId ? 'bg-navy-700 text-white border-navy-700' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-navy-700'
              }`}
            >
              All Sectors
            </button>
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setCategoryId(c.id)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-xl border transition-colors ${
                  categoryId === c.id ? 'bg-navy-700 text-white border-navy-700' : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-navy-700'
                }`}
              >
                {c.name}{c.itemCount != null && ` (${c.itemCount})`}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : !products?.content?.length ? (
          <EmptyState
            icon={<Package className="w-8 h-8 text-gray-300" />}
            title="No products listed yet"
            description="Be the first business to list a product or service on KaroBiz."
          />
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.content.map(item => <ProductCard key={item.id} item={item} />)}
          </div>
        )}
      </div>
    </section>
  )
}

export default function HomePage() {
  const navigate = useNavigate()
  const [queryInput, setQueryInput] = useState('')

  function submitSearch(q) {
    const cleaned = (q || '').trim()
    navigate(cleaned ? `/search?q=${encodeURIComponent(cleaned)}` : '/search')
  }

  return (
    <div>

      {/* ── Hero (Mobbin navy gradient + AI Search + preserved India map) ── */}
      <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5">
                <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                100% GST &amp; PAN verified Indian suppliers
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight mb-4">
                Source direct from{' '}
                <span className="text-ember-400">India&apos;s verified factories</span>{' '}
                &amp; suppliers.
              </h1>
              <p className="text-base text-blue-100/85 leading-relaxed mb-6 max-w-xl">
                Search by product, service, or describe what your business needs — AI matches relevant suppliers, materials, and services in seconds.
              </p>

              {/* AI Smart Search Bar */}
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  submitSearch(queryInput)
                }}
                className="bg-white rounded-xl p-1.5 flex items-center gap-2 shadow-xl max-w-xl mb-3"
              >
                <Search className="w-4 h-4 text-gray-400 ml-3 flex-shrink-0" />
                <input
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="Describe what you need (e.g. 'paint', 'opening a bakery', 'cotton')..."
                  className="w-full px-1 py-2.5 text-sm text-gray-900 placeholder-gray-400 focus:outline-none min-w-0"
                />
                <button
                  type="submit"
                  className="bg-ember-500 hover:bg-ember-600 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors flex-shrink-0"
                >
                  AI Search
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-2 text-xs text-blue-100/80 mb-7">
                <span>Try:</span>
                {['paint', 'opening a bakery', 'cotton'].map(term => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => submitSearch(term)}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white font-medium transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mb-8">
                <Link to="/register" className="btn-primary py-3 px-6 text-sm rounded-xl">
                  Start for free →
                </Link>
                <Link to="/businesses" className="py-3 px-6 text-sm font-semibold rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white transition-colors">
                  Browse suppliers
                </Link>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-7 flex-wrap pt-5 border-t border-white/15">
                {[
                  { val: '4,800+', label: 'Verified businesses' },
                  { val: '1.2L+', label: 'Deals closed' },
                  { val: '₹2.3Cr+', label: 'Trade facilitated' },
                ].map(s => (
                  <div key={s.label}>
                    <div className="text-xl font-bold text-white">{s.val}</div>
                    <div className="text-xs text-blue-200/80">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Preserved IndiaNetworkAnimation */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
                <div className="aspect-[4/3]">
                  <IndiaNetworkAnimation />
                </div>
                <div className="px-4 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-navy-700 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-green-600" />
                    GST + PAN verified network
                  </span>
                  <span className="text-gray-500">Mumbai · Delhi · Surat · Bengaluru</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Marketplace (categories + products) ──────────────────────────── */}
      <MarketplaceSection />

      {/* ── Trust bar ────────────────────────────────────────────────────── */}
      <section className="bg-navy-700 py-5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-6">
            {[
              { icon: <ShieldCheck className="w-4 h-4" />, text: 'GST & PAN verified businesses' },
              { icon: <CheckCircle className="w-4 h-4" />, text: 'Structured RFQ-quote-order flow' },
              { icon: <MessageSquare className="w-4 h-4" />, text: 'Direct negotiation chat' },
              { icon: <TrendingUp className="w-4 h-4" />, text: 'Secure payment & invoice' },
            ].map(t => (
              <div key={t.text} className="flex items-center gap-2 text-white text-sm">
                <span className="text-blue-300">{t.icon}</span>
                {t.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-16 bg-warm border-y border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold text-ember-500 uppercase tracking-widest mb-2">The process</p>
            <h2 className="text-2xl font-bold text-gray-900">From requirement to delivery</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOW.map((h, i) => (
              <div key={h.step} className="relative">
                {i < HOW.length - 1 && (
                  <div className="hidden lg:block absolute top-5 left-full w-full h-px bg-gray-200 z-0" style={{ width: 'calc(100% - 2rem)', left: 'calc(100% - 1rem)' }} />
                )}
                <div className="relative z-10">
                  <div className="w-9 h-9 bg-navy-700 rounded flex items-center justify-center text-white text-xs font-bold mb-4">
                    {h.step}
                  </div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1.5">{h.title}</h3>
                  <p className="text-xs text-gray-600 leading-relaxed">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-xs font-semibold text-ember-500 uppercase tracking-widest mb-2">From our users</p>
            <h2 className="text-2xl font-bold text-gray-900">Businesses that use KaroBiz daily</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map(t => (
              <div key={t.name} className="card">
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <span key={i} className="text-amber-400 text-sm">★</span>
                  ))}
                  {[...Array(5 - t.rating)].map((_, i) => (
                    <span key={i} className="text-gray-200 text-sm">★</span>
                  ))}
                </div>
                <p className="text-sm text-gray-700 leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="text-sm font-semibold text-gray-900">{t.name}</div>
                  <div className="text-xs text-gray-500">{t.business} · {t.city}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ───────────────────────────────────────────────────── */}
      <section className="bg-navy-700 py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to grow your business?</h2>
          <p className="text-sm text-blue-200 mb-7 leading-relaxed">
            Join 4,800+ verified businesses already trading on KaroBiz.
            Free to join. No commission until you close a deal.
          </p>
          <div className="flex justify-center gap-3">
            <Link to="/register" className="bg-ember-500 text-white font-semibold px-7 py-3 rounded hover:bg-ember-600 transition-colors text-sm">
              Create free account
            </Link>
            <Link to="/rfq/open" className="border border-blue-400 text-blue-100 font-semibold px-7 py-3 rounded hover:bg-blue-800 transition-colors text-sm">
              Browse requirements
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold text-ember-500 uppercase tracking-widest mb-2">FAQ</p>
            <h2 className="text-2xl font-bold text-gray-900">Common questions</h2>
          </div>
          {FAQS.map(f => <FAQ key={f.q} {...f} />)}
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────────────── */}
      <section id="contact" className="py-16 bg-warm border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="text-xs font-semibold text-ember-500 uppercase tracking-widest mb-2">Get in touch</p>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">We're here to help</h2>
              <p className="text-sm text-gray-600 leading-relaxed mb-6">
                Questions about listing your business, payment issues, or anything else — reach us directly.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-100 rounded flex items-center justify-center text-green-600 text-sm">📱</div>
                  <div>
                    <div className="text-xs text-gray-500">WhatsApp (fastest)</div>
                    <a href="https://wa.me/916200748452" className="text-sm font-medium text-gray-900 hover:text-ember-500">+91 6200748452</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-600 text-sm">✉️</div>
                  <div>
                    <div className="text-xs text-gray-500">Email</div>
                    <a href="mailto:sarthakbhushan7s@gmail.com" className="text-sm font-medium text-gray-900 hover:text-ember-500">sarthakbhushan7s@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Send a message</h3>
              <form className="space-y-3" onSubmit={e => e.preventDefault()}>
                <div>
                  <label className="label">Your name</label>
                  <input className="input" placeholder="Ramesh Agarwal" />
                </div>
                <div>
                  <label className="label">Phone number</label>
                  <input className="input" placeholder="+91 6200748452" type="tel" />
                </div>
                <div>
                  <label className="label">Message</label>
                  <textarea className="input" rows={3} placeholder="Tell us what you need..." />
                </div>
                <button className="btn-primary w-full py-3">Send message</button>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}