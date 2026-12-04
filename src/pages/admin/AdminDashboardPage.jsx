import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useAdminAnalytics, useAdminBusinesses, useUpdateBusinessStatus } from '../../hooks/useApi'
import { formatDate } from '../../lib/utils'
import Spinner from '../../components/ui/Spinner'
import EmptyState from '../../components/ui/EmptyState'
import {
  BarChart3,
  Building2,
  CheckCircle2,
  ClipboardList,
  Globe,
  LogOut,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Users,
  XCircle,
} from 'lucide-react'

const STATUS_TABS = ['PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED']

function StatusBadge({ status }) {
  const styles = {
    PENDING: 'bg-amber-50 text-amber-700 border-amber-200',
    IN_REVIEW: 'bg-blue-50 text-blue-700 border-blue-200',
    VERIFIED: 'bg-green-50 text-green-700 border-green-200',
    REJECTED: 'bg-red-50 text-red-700 border-red-200',
    SUSPENDED: 'bg-gray-100 text-gray-700 border-gray-300',
  }
  return (
    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${styles[status] || styles.PENDING}`}>
      {status}
    </span>
  )
}

function BusinessVerificationTab() {
  const [statusFilter, setStatusFilter] = useState('PENDING')
  const [page, setPage] = useState(0)
  const { data, isLoading, isError } = useAdminBusinesses(statusFilter, page)
  const updateStatus = useUpdateBusinessStatus()

  function handleStatusChange(id, nextStatus) {
    updateStatus.mutate({ id, status: nextStatus })
  }

  return (
    <div>
      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex flex-wrap gap-2">
          {STATUS_TABS.map(st => (
            <button
              key={st}
              onClick={() => { setStatusFilter(st); setPage(0) }}
              className={`text-xs font-semibold px-3.5 py-2 rounded-lg border transition-colors ${
                statusFilter === st
                  ? 'bg-navy-700 text-white border-navy-700'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-navy-700'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        {data?.totalElements != null && (
          <span className="text-xs text-gray-500">
            {data.totalElements} {statusFilter.toLowerCase()} business{data.totalElements === 1 ? '' : 'es'}
          </span>
        )}
      </div>

      {isLoading ? (
        <div className="flex justify-center py-16"><Spinner size="lg" /></div>
      ) : isError ? (
        <EmptyState
          icon="⚠️"
          title="Could not load businesses"
          description="Verify your admin session and backend connection."
        />
      ) : !data?.content?.length ? (
        <div className="bg-white border border-gray-200 rounded-xl p-8">
          <EmptyState
            icon="🏢"
            title={`No ${statusFilter.toLowerCase()} businesses`}
            description="Newly registered businesses will appear here for GST & PAN review."
          />
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {data.content.map(b => (
              <div key={b.id} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-navy-50 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Building2 className="w-5 h-5 text-navy-700" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-bold text-gray-900">{b.name}</h3>
                        <StatusBadge status={b.status} />
                        <span className="text-[11px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-medium">
                          {b.businessType?.replace('_', ' ')}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Registered {formatDate(b.createdAt)} · ID #{b.id}
                      </p>
                    </div>
                  </div>

                  {/* Verification Actions */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {b.status !== 'VERIFIED' && (
                      <button
                        disabled={updateStatus.isPending}
                        onClick={() => handleStatusChange(b.id, 'VERIFIED')}
                        className="inline-flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Approve &amp; Verify
                      </button>
                    )}
                    {b.status !== 'REJECTED' && b.status !== 'VERIFIED' && (
                      <button
                        disabled={updateStatus.isPending}
                        onClick={() => handleStatusChange(b.id, 'REJECTED')}
                        className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors disabled:opacity-50"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Reject
                      </button>
                    )}
                    {b.status === 'VERIFIED' && (
                      <button
                        disabled={updateStatus.isPending}
                        onClick={() => handleStatusChange(b.id, 'SUSPENDED')}
                        className="inline-flex items-center gap-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-xs font-semibold px-3.5 py-2 rounded-lg transition-colors disabled:opacity-50"
                      >
                        Suspend
                      </button>
                    )}
                  </div>
                </div>

                {b.description && (
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{b.description}</p>
                )}

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 bg-warm rounded-lg p-3.5 border border-gray-100 text-xs">
                  <div>
                    <span className="text-gray-400 block">GST Number</span>
                    <span className="font-mono font-semibold text-gray-900">{b.gstNumber || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">PAN Number</span>
                    <span className="font-mono font-semibold text-gray-900">{b.panNumber || 'Not provided'}</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Location</span>
                    <span className="inline-flex items-center gap-1 font-medium text-gray-900">
                      <MapPin className="w-3 h-3 text-gray-400" />
                      {b.city}, {b.state} {b.pincode ? `- ${b.pincode}` : ''}
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block">Contact</span>
                    <span className="inline-flex items-center gap-1 font-medium text-gray-900">
                      <Phone className="w-3 h-3 text-gray-400" />
                      {b.phone || 'Not provided'}
                    </span>
                  </div>
                  {b.address && (
                    <div className="sm:col-span-2 lg:col-span-3">
                      <span className="text-gray-400 block">Address</span>
                      <span className="text-gray-800">{b.address}</span>
                    </div>
                  )}
                  {b.website && (
                    <div>
                      <span className="text-gray-400 block">Website</span>
                      <a
                        href={b.website.startsWith('http') ? b.website : `https://${b.website}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-navy-700 hover:underline font-medium"
                      >
                        <Globe className="w-3 h-3" /> {b.website}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {data.totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                disabled={data.first}
                onClick={() => setPage(p => p - 1)}
                className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40"
              >
                Previous
              </button>
              <span className="text-xs text-gray-500">
                Page {data.page + 1} of {data.totalPages}
              </span>
              <button
                disabled={data.last}
                onClick={() => setPage(p => p + 1)}
                className="btn-secondary text-xs py-1.5 px-3 disabled:opacity-40"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

function AnalyticsTab() {
  const { data: stats, isLoading, isError } = useAdminAnalytics()

  if (isLoading) {
    return <div className="flex justify-center py-16"><Spinner size="lg" /></div>
  }

  if (isError || !stats) {
    return (
      <EmptyState
        icon="⚠️"
        title="Could not load analytics"
        description="Make sure the backend is running and /api/v1/admin/analytics is reachable."
      />
    )
  }

  const totalBiz = stats.totalBusinesses || 0
  const verifiedPct = totalBiz ? Math.round((stats.verifiedBusinesses / totalBiz) * 100) : 0
  const pendingPct = totalBiz ? Math.round((stats.pendingBusinesses / totalBiz) * 100) : 0
  const rejectedPct = totalBiz ? Math.max(0, 100 - verifiedPct - pendingPct) : 0

  const chartSeries = [
    { label: 'Users', value: stats.totalUsers || 0, color: '#2563a8' },
    { label: 'Businesses', value: stats.totalBusinesses || 0, color: '#1A3C5E' },
    { label: 'Verified', value: stats.verifiedBusinesses || 0, color: '#16a34a' },
    { label: 'Catalog', value: stats.activeCatalogItems || 0, color: '#E8572A' },
    { label: 'Open RFQs', value: stats.openRfqs || 0, color: '#7c3aed' },
    { label: 'Orders', value: stats.totalOrders || 0, color: '#059669' },
  ]
  const maxVal = Math.max(1, ...chartSeries.map(s => s.value))

  // Donut geometry (r = 42, circumference ≈ 263.89)
  const R = 42
  const C = 2 * Math.PI * R
  const vLen = totalBiz ? (stats.verifiedBusinesses / totalBiz) * C : 0
  const pLen = totalBiz ? (stats.pendingBusinesses / totalBiz) * C : 0
  const rLen = totalBiz ? (stats.rejectedBusinesses / totalBiz) * C : 0

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, accent: 'bg-blue-50 text-blue-700' },
    { label: 'Total Businesses', value: stats.totalBusinesses, icon: Building2, accent: 'bg-navy-50 text-navy-700' },
    { label: 'Pending Verification', value: stats.pendingBusinesses, icon: ShieldCheck, accent: 'bg-amber-50 text-amber-700' },
    { label: 'Verified Suppliers', value: stats.verifiedBusinesses, icon: CheckCircle2, accent: 'bg-green-50 text-green-700' },
    { label: 'Active Catalog Items', value: `${stats.activeCatalogItems} / ${stats.totalCatalogItems}`, icon: Package, accent: 'bg-ember-50 text-ember-600' },
    { label: 'Open RFQs', value: `${stats.openRfqs} / ${stats.totalRfqs}`, icon: ClipboardList, accent: 'bg-purple-50 text-purple-700' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingBag, accent: 'bg-emerald-50 text-emerald-700' },
  ]

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => {
          const Icon = c.icon
          return (
            <div key={c.label} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-gray-500">{c.label}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${c.accent}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className="text-2xl font-extrabold text-gray-900">{c.value}</div>
            </div>
          )
        })}
      </div>

      {/* Graphs */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Platform Activity Bar Chart */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-900">Platform Activity Overview</h3>
            <p className="text-xs text-gray-500">Live counts across users, suppliers, catalog, RFQs, and orders</p>
          </div>

          <svg viewBox="0 0 540 220" className="w-full h-56">
            {[0, 0.25, 0.5, 0.75, 1].map((t, idx) => {
              const y = 175 - t * 140
              return (
                <g key={idx}>
                  <line x1="36" y1={y} x2="520" y2={y} stroke="#f1f5f9" strokeWidth="1" />
                  <text x="28" y={y + 4} textAnchor="end" fontSize="10" fill="#94a3b8">
                    {Math.round(maxVal * t)}
                  </text>
                </g>
              )
            })}

            {chartSeries.map((s, i) => {
              const barW = 44
              const gap = 36
              const x = 52 + i * (barW + gap)
              const h = (s.value / maxVal) * 140
              const y = 175 - h
              return (
                <g key={s.label}>
                  <rect x={x} y={y} width={barW} height={Math.max(h, 2)} rx="6" fill={s.color} />
                  <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#111827">
                    {s.value}
                  </text>
                  <text x={x + barW / 2} y="196" textAnchor="middle" fontSize="11" fill="#4b5563">
                    {s.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Business Verification Donut Chart */}
        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Business Verification Breakdown</h3>
            <p className="text-xs text-gray-500">Share of registered businesses by approval status</p>
          </div>

          <div className="flex items-center justify-center my-4">
            <svg viewBox="0 0 120 120" className="w-40 h-40">
              <circle cx="60" cy="60" r={R} fill="none" stroke="#f3f4f6" strokeWidth="14" />
              {totalBiz > 0 && (
                <>
                  <circle
                    cx="60" cy="60" r={R} fill="none" stroke="#22c55e" strokeWidth="14"
                    strokeDasharray={`${vLen} ${C}`}
                    transform="rotate(-90 60 60)"
                  />
                  <circle
                    cx="60" cy="60" r={R} fill="none" stroke="#fbbf24" strokeWidth="14"
                    strokeDasharray={`${pLen} ${C}`}
                    strokeDashoffset={-vLen}
                    transform="rotate(-90 60 60)"
                  />
                  <circle
                    cx="60" cy="60" r={R} fill="none" stroke="#ef4444" strokeWidth="14"
                    strokeDasharray={`${rLen} ${C}`}
                    strokeDashoffset={-(vLen + pLen)}
                    transform="rotate(-90 60 60)"
                  />
                </>
              )}
              <text x="60" y="57" textAnchor="middle" fontSize="18" fontWeight="800" fill="#111827">{totalBiz}</text>
              <text x="60" y="72" textAnchor="middle" fontSize="10" fill="#6b7280">Total</text>
            </svg>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-xs pt-2 border-t border-gray-100">
            <span className="flex items-center gap-1.5 text-gray-700">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              Verified: <strong>{stats.verifiedBusinesses}</strong> ({verifiedPct}%)
            </span>
            <span className="flex items-center gap-1.5 text-gray-700">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              Pending: <strong>{stats.pendingBusinesses}</strong> ({pendingPct}%)
            </span>
            <span className="flex items-center gap-1.5 text-gray-700">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
              Rejected: <strong>{stats.rejectedBusinesses}</strong> ({rejectedPct}%)
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AdminDashboardPage() {
  const { user, logout } = useAuth()
  const [activeTab, setActiveTab] = useState('verification')

  return (
    <div className="min-h-screen bg-warm">
      {/* Top Bar */}
      <header className="bg-navy-900 text-white border-b border-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-ember-500 rounded-lg flex items-center justify-center font-bold text-sm">
              K
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight">KaroBiz Admin Console</h1>
              <p className="text-xs text-blue-200">
                Signed in as {user?.name} ({user?.email})
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-xs text-blue-200 hover:text-white">
              View Marketplace
            </Link>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-navy-800 hover:bg-navy-700 border border-navy-700 rounded-lg px-3 py-2"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex gap-2">
          <button
            onClick={() => setActiveTab('verification')}
            className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-3 border-b-2 transition-colors ${
              activeTab === 'verification'
                ? 'border-ember-500 text-white'
                : 'border-transparent text-blue-200 hover:text-white'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            Business Verification
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`inline-flex items-center gap-2 text-xs font-semibold px-4 py-3 border-b-2 transition-colors ${
              activeTab === 'analytics'
                ? 'border-ember-500 text-white'
                : 'border-transparent text-blue-200 hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Analytics
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {activeTab === 'verification' ? <BusinessVerificationTab /> : <AnalyticsTab />}
      </main>
    </div>
  )
}
