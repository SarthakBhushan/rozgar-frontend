import { useAuth } from '../../context/AuthContext'

export default function AdminDashboardPage() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-8">
      <div className="flex items-center justify-between mb-8 max-w-5xl mx-auto">
        <div>
          <h1 className="text-xl font-bold">Admin dashboard</h1>
          <p className="text-sm text-gray-400">Signed in as {user?.name} ({user?.email})</p>
        </div>
        <button
          onClick={logout}
          className="text-sm text-gray-400 hover:text-white border border-gray-800 rounded px-3 py-1.5"
        >
          Sign out
        </button>
      </div>

      <div className="max-w-5xl mx-auto bg-gray-900 border border-gray-800 rounded-lg p-6 text-gray-400 text-sm">
        Nothing built here yet — this is just the role-gated shell. Next up: user
        management, business verification queue, RFQ/order oversight, etc.
      </div>
    </div>
  )
}