import { TrendingDestinationsWidget } from "@/components/trending-destinations-widget"
import { Navigation } from "@/components/navigation"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">Travel Dashboard</h1>
          <p className="text-xl text-gray-300">Discover trending destinations with AI-powered recommendations</p>
        </div>

        <TrendingDestinationsWidget />
      </div>
    </div>
  )
}
