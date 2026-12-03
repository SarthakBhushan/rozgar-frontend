import { useParams, Link } from 'react-router-dom'
import { useCatalogItem } from '../hooks/useApi'
import Spinner from '../components/ui/Spinner'
import { formatCurrency } from '../lib/utils'
import { ImageOff, MapPin, Building2, ArrowLeft } from 'lucide-react'

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data: item, isLoading, isError } = useCatalogItem(id)

  if (isLoading) {
    return <div className="flex justify-center py-24"><Spinner size="lg" /></div>
  }

  if (isError || !item) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center">
        <p className="text-sm text-gray-500 mb-4">This product isn't available anymore.</p>
        <Link to="/" className="btn-secondary">Back to home</Link>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-gray-500 hover:text-navy-700 mb-6">
        <ArrowLeft className="w-3.5 h-3.5" /> Back to marketplace
      </Link>

      <div className="grid md:grid-cols-2 gap-10">
        <div className="aspect-square rounded-lg bg-gray-50 border border-gray-100 overflow-hidden flex items-center justify-center">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          ) : (
            <ImageOff className="w-10 h-10 text-gray-300" />
          )}
        </div>

        <div>
          {item.category && (
            <span className="text-2xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full mb-3 inline-block">
              {item.category.name}
            </span>
          )}
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h1>
          <div className="text-2xl font-bold text-navy-700 mb-1">
            {formatCurrency(item.pricePerUnit)}<span className="text-sm font-normal text-gray-400">/{item.unit}</span>
          </div>
          <p className="text-xs text-gray-500 mb-6">Minimum order: {item.minOrderQuantity} {item.unit}</p>

          {item.description && (
            <p className="text-sm text-gray-600 leading-relaxed mb-6">{item.description}</p>
          )}

          {item.businessId && (
            <div className="card mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-navy-50 rounded flex items-center justify-center">
                  <Building2 className="w-4 h-4 text-navy-700" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-gray-900">{item.businessName || 'Seller'}</div>
                  {item.businessCity && (
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {item.businessCity}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/rfq/post" className="btn-primary text-center py-3 flex-1">
              Request a quote
            </Link>
            {item.businessId && (
              <Link to={`/businesses/${item.businessId}`} className="btn-secondary text-center py-3 flex-1">
                View seller profile
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}