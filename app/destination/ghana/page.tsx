import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign, Camera, Utensils, Plane, Shield, Calendar, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

export default function GhanaPage() {
  const destination = {
    name: "Ghana",
    country: "Ghana",
    continent: "Africa",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Rich culture, historic castles, vibrant markets, and beautiful beaches along the Gold Coast.",
    longDescription:
      "Ghana, the Gateway to Africa, offers visitors a unique blend of rich cultural heritage, historic significance, and natural beauty. From the haunting slave castles along the coast to the vibrant markets of Kumasi, Ghana provides an authentic African experience with warm hospitality and fascinating traditions.",
    highlights: ["Cape Coast Castle", "Kumasi Markets", "Kakum National Park", "Independence Arch", "Labadi Beach"],
    bestTime: "November - March (Dry Season)",
    budget: "$25-55/day",
    rating: 4.3,
    currency: "Ghanaian Cedi (GHS)",
    language: "English, Twi, Ga",
    timeZone: "UTC+0 (GMT)",
    climate: "Tropical, 24-32°C year-round",
    population: "32.8 million",
    attractions: [
      {
        name: "Cape Coast Castle",
        description: "Historic slave castle with museum",
        image:
          "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
      {
        name: "Kakum National Park",
        description: "Rainforest canopy walkway experience",
        image:
          "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Kumasi Central Market",
        description: "West Africa's largest market",
        image:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
    ],
    cuisine: [
      { dish: "Jollof Rice", description: "Spiced rice with tomatoes and vegetables", price: "$3-6" },
      { dish: "Banku with Tilapia", description: "Fermented corn dough with grilled fish", price: "$4-8" },
      { dish: "Kelewele", description: "Spiced fried plantain cubes", price: "$1-3" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel/Guesthouse",
        description: "Basic accommodation with local charm",
        priceRange: "$10-25/night",
      },
      {
        type: "Mid-range",
        name: "Boutique Hotel",
        description: "Comfortable hotels with amenities",
        priceRange: "$40-80/night",
      },
      {
        type: "Luxury",
        name: "Beach Resort",
        description: "High-end resorts along the coast",
        priceRange: "$120-300/night",
      },
    ],
    culturalTips: [
      "Greet with right hand and show respect to elders",
      "Remove shoes when entering homes",
      "Dress modestly when visiting traditional areas",
      "Learn basic Twi phrases for better connections",
    ],
    safetyTips: [
      "Drink bottled water and eat at reputable places",
      "Use registered tour guides for historical sites",
      "Keep valuables secure in crowded markets",
      "Be cautious when swimming at beaches",
    ],
    packingList: [
      "Light, breathable cotton clothing",
      "Insect repellent and sunscreen",
      "Comfortable walking shoes",
      "Hat and sunglasses",
      "Hand sanitizer",
      "Camera for cultural sites",
    ],
    visaInfo:
      "Most nationalities need a visa. Visa on arrival available for some countries. Yellow fever vaccination required.",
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
