import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign, Camera, Utensils, Plane, Shield, Calendar, Users } from 'lucide-react'
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

export default function CapeTownDetailPage() {
  const destination = {
    name: "Cape Town",
    country: "South Africa",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Stunning coastal city with Table Mountain, wine regions, and rich history.",
    longDescription:
      "Cape Town, known as the Mother City, is one of the world's most beautiful cities, nestled between the iconic Table Mountain and the Atlantic Ocean. This vibrant metropolis offers a unique blend of natural beauty, rich history, world-class wine regions, and diverse cultural experiences that captivate every visitor.",
    highlights: ["Table Mountain", "V&A Waterfront", "Cape Winelands", "Robben Island", "Cape Point"],
    bestTime: "November - March (Summer season)",
    budget: "$45-85/day",
    rating: 4.8,
    currency: "South African Rand (ZAR)",
    language: "English, Afrikaans, Xhosa",
    timeZone: "UTC+2 (SAST)",
    climate: "Mediterranean, 15-26°C year-round",
    population: "4.6 million",
    attractions: [
      {
        name: "Table Mountain",
        description: "Iconic flat-topped mountain with cable car access",
        image:
          "https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "V&A Waterfront",
        description: "Historic harbor with shopping, dining, and entertainment",
        image:
          "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
      {
        name: "Robben Island",
        description: "UNESCO World Heritage site and former prison",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
    ],
    cuisine: [
      { dish: "Bobotie", description: "Traditional spiced mince dish with egg topping", price: "$8-12" },
      { dish: "Braai", description: "South African barbecue with various meats", price: "$15-25" },
      { dish: "Koeksisters", description: "Sweet twisted pastry soaked in syrup", price: "$2-4" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Backpacker Hostel",
        description: "Social accommodation in city center",
        priceRange: "$15-30/night",
      },
      {
        type: "Mid-range",
        name: "Boutique Hotel",
        description: "Stylish hotels with mountain or ocean views",
        priceRange: "$60-120/night",
      },
      {
        type: "Luxury",
        name: "5-Star Resort",
        description: "World-class luxury with spa and fine dining",
        priceRange: "$200-500/night",
      },
    ],
    transportation: [
      { type: "MyCiTi Bus", description: "Reliable public bus system", cost: "$1-3/trip" },
      { type: "Uber/Bolt", description: "Convenient ride-sharing services", cost: "$3-15/trip" },
      { type: "Car Rental", description: "Best for exploring wine regions", cost: "$25-50/day" },
    ],
    culturalTips: [
      "Learn about apartheid history respectfully",
      "Tipping 10-15% is customary",
      "Greet people warmly - South Africans are friendly",
      "Respect the diverse cultural heritage",
    ],
    safetyTips: [
      "Stay aware of your surroundings",
      "Don't display expensive items openly",
      "Use reputable tour operators",
      "Avoid walking alone at night",
    ],
    packingList: [
      "Layers for changing weather",
      "Comfortable hiking shoes",
      "Sun protection (hat, sunscreen)",
      "Light rain jacket",
      "Camera for stunning views",
      "Swimwear for beaches",
    ],
    visaInfo:
      "Most nationalities can enter South Africa visa-free for 90 days. Passport must be valid for 30 days after departure.",
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-96 overflow-hidden">
        <Image src={destination.heroImage || "/placeholder.svg"} alt={destination.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <h1 className="text-5xl font-bold mb-4">{destination.name}</h1>
            <p className="text-xl mb-4">
              {destination.country}, {destination.continent}
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 mr-1" />
                <span>{destination.rating}</span>
              </div>
              <Badge className="bg-teal-600 text-white">{destination.budget}</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Overview */}
        <section className="mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-6">About {destination.name}</h2>
              <p className="text-lg text-gray-300 mb-6">{destination.longDescription}</p>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <Clock className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Best Time</h3>
                  <p className="text-sm text-gray-300">{destination.bestTime}</p>
                </div>
                <div className="text-center">
                  <DollarSign className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Currency</h3>
                  <p className="text-sm text-gray-300">{destination.currency}</p>
                </div>
                <div className="text-center">
                  <Users className="h-8 w-8 text-purple-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Population</h3>
                  <p className="text-sm text-gray-300">{destination.population}</p>
                </div>
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-1">Time Zone</h3>
                  <p className="text-sm text-gray-300">{destination.timeZone}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Top Attractions */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-white mb-8">Top Attractions</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.attractions.map((attraction, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <Image
                      src={attraction.image || "/placeholder.svg"}
                      alt={attraction.name}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold">{attraction.name}</h3>
                      <Badge className="bg-teal-600 text-white text-xs">{attraction.category}</Badge>
                    </div>
                    <p className="text-gray-300 text-sm">{attraction.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Cuisine & Accommodation */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Local Cuisine */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Utensils className="mr-2 h-6 w-6 text-teal-400" />
                Local Cuisine
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {destination.cuisine.map((dish, index) => (
                  <div key={index} className="border-b border-white/10 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold">{dish.dish}</h4>
                      <span className="text-teal-300 text-sm">{dish.price}</span>
                    </div>
                    <p className="text-gray-300 text-sm">{dish.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Accommodation */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="mr-2 h-6 w-6 text-teal-400" />
                Accommodation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {destination.accommodation.map((acc, index) => (
                  <div key={index} className="border-b border-white/10 pb-3 last:border-b-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold">{acc.type}</h4>
                      <span className="text-teal-300 text-sm">{acc.priceRange}</span>
                    </div>
                    <p className="text-gray-400 text-xs mb-1">{acc.name}</p>
                    <p className="text-gray-300 text-sm">{acc.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Travel Tips */}
        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Camera className="mr-2 h-5 w-5 text-teal-400" />
                Cultural Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {destination.culturalTips.map((tip, index) => (
                  <li key={index} className="text-gray-300 text-sm flex items-start">
                    <span className="text-teal-400 mr-2">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="mr-2 h-5 w-5 text-teal-400" />
                Safety Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {destination.safetyTips.map((tip, index) => (
                  <li key={index} className="text-gray-300 text-sm flex items-start">
                    <span className="text-teal-400 mr-2">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Plane className="mr-2 h-5 w-5 text-teal-400" />
                Packing List
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {destination.packingList.map((item, index) => (
                  <li key={index} className="text-gray-300 text-sm flex items-start">
                    <span className="text-teal-400 mr-2">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Visa Information */}
        <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white mb-12">
          <CardHeader>
            <CardTitle>Visa & Entry Requirements</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300">{destination.visaInfo}</p>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Visit {destination.name}?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Let our AI assistant create a personalized itinerary for your {destination.name} adventure.
          </p>
          <Link href={`/plan-trip?destination=${encodeURIComponent(destination.name)}`}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              <MapPin className="mr-2 h-5 w-5" />
              Plan Your {destination.name} Trip
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
