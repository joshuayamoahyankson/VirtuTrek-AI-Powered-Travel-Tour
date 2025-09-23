"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { useState, useEffect } from "react"

// Define destination attraction coordinates
const destinationAttractions = {
  Ghana: [
    { name: "Boti Falls", lat: 6.2156, lng: -0.1813 },
    { name: "Kakum National Park", lat: 5.4161, lng: -1.3976 },
    { name: "Cape Coast Castle", lat: 5.1036, lng: -1.2466 },
    { name: "Wli Waterfalls", lat: 7.131, lng: 0.619 },
    { name: "Mole National Park", lat: 9.7026, lng: -1.803 },
    { name: "Lake Volta (Akosombo)", lat: 6.3072, lng: 0.066 },
    { name: "Independence Arch (Accra)", lat: 5.5505, lng: -0.1993 },
  ],
  Kenya: [
    { name: "Maasai Mara National Reserve", lat: -1.4931, lng: 35.1439 },
    { name: "Mount Kenya", lat: 0.1521, lng: 37.3084 },
    { name: "Nairobi National Park", lat: -1.3733, lng: 36.8589 },
    { name: "Giraffe Centre (Nairobi)", lat: -1.361, lng: 36.723 },
    { name: "Hell's Gate National Park", lat: -0.8963, lng: 36.3628 },
    { name: "Diani Beach", lat: -4.2959, lng: 39.5948 },
    { name: "Amboseli National Park", lat: -2.6481, lng: 37.2605 },
  ],
  "South Africa": [
    { name: "Table Mountain", lat: -33.9628, lng: 18.4098 },
    { name: "Kruger National Park", lat: -23.9884, lng: 31.5547 },
    { name: "Robben Island", lat: -33.8066, lng: 18.3662 },
    { name: "Boulders Beach (Penguins)", lat: -34.1976, lng: 18.4511 },
    { name: "Cape Winelands (Stellenbosch)", lat: -33.9333, lng: 18.8617 },
    { name: "Drakensberg Mountains", lat: -29.5328, lng: 29.0339 },
    { name: "Garden Route National Park", lat: -33.9519, lng: 23.5701 },
  ],
  Japan: [
    { name: "Tokyo Tower", lat: 35.6586, lng: 139.7454 },
    { name: "Fushimi Inari Shrine (Kyoto)", lat: 34.9671, lng: 135.7727 },
    { name: "Hiroshima Peace Memorial Park", lat: 34.3928, lng: 132.4536 },
    { name: "Arashiyama Bamboo Grove", lat: 35.0094, lng: 135.6668 },
    { name: "Mount Fuji (Viewing Point)", lat: 35.3606, lng: 138.7274 },
    { name: "Osaka Castle", lat: 34.6873, lng: 135.5262 },
    { name: "Nara Deer Park", lat: 34.6851, lng: 135.8431 },
  ],
  Thailand: [
    { name: "Grand Palace, Bangkok", lat: 13.75, lng: 100.4913 },
    { name: "Phi Phi Islands", lat: 7.7407, lng: 98.7766 },
    { name: "Chiang Mai Old City", lat: 18.7883, lng: 98.9853 },
    { name: "Wat Pho (Reclining Buddha)", lat: 13.746, lng: 100.4931 },
    { name: "Doi Inthanon National Park", lat: 18.5886, lng: 98.4816 },
    { name: "Ao Nang Beach (Krabi)", lat: 8.0326, lng: 98.826 },
    { name: "Floating Markets (Damnoen Saduak)", lat: 13.5182, lng: 99.961 },
  ],
  France: [
    { name: "Eiffel Tower, Paris", lat: 48.8584, lng: 2.2945 },
    { name: "French Riviera (Nice)", lat: 43.7102, lng: 7.262 },
    { name: "Mont Saint-Michel", lat: 48.6361, lng: -1.5115 },
    { name: "Louvre Museum", lat: 48.8606, lng: 2.3376 },
    { name: "Palace of Versailles", lat: 48.8049, lng: 2.1204 },
    { name: "Château de Chambord", lat: 47.6161, lng: 1.5164 },
    { name: "Provence Lavender Fields (Valensole)", lat: 43.8391, lng: 5.9823 },
  ],
}

// Map center coordinates for each country
const countryCoordinates = {
  Ghana: { lat: 7.9465, lng: -1.0232, zoom: 6 },
  Kenya: { lat: 0.0236, lng: 37.9062, zoom: 6 },
  "South Africa": { lat: -30.5595, lng: 22.9375, zoom: 5 },
  Japan: { lat: 36.2048, lng: 138.2529, zoom: 5 },
  Thailand: { lat: 15.87, lng: 100.9925, zoom: 5 },
  France: { lat: 46.2276, lng: 2.2137, zoom: 5 },
}

const destinations = [
  {
    name: "Ghana",
    continent: "Africa",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/GHANA-k874DCfMicil7IwEZAPIohCqSAkaSs.png",
    description: "Rich culture, historic castles, vibrant markets, and beautiful beaches along the Gold Coast.",
    highlights: ["Cape Coast Castle", "Kumasi Markets", "Kakum National Park", "Accra Nightlife"],
    bestTime: "Nov - Mar",
    budget: "$50-80/day",
    rating: 4.6,
  },
  {
    name: "Kenya",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Safari adventures, Maasai culture, stunning landscapes, and the Great Migration.",
    highlights: ["Maasai Mara", "Mount Kenya", "Diani Beach", "Nairobi National Park"],
    bestTime: "Jul - Oct",
    budget: "$60-100/day",
    rating: 4.8,
  },
  {
    name: "South Africa",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Wine regions, safari experiences, stunning coastlines, and vibrant cities.",
    highlights: ["Table Mountain", "Kruger National Park", "Cape Winelands", "Garden Route"],
    bestTime: "Mar - May",
    budget: "$70-120/day",
    rating: 4.7,
  },
  {
    name: "Japan",
    continent: "Asia",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Ancient temples, modern cities, cherry blossoms, and incredible cuisine.",
    highlights: ["Tokyo", "Kyoto Temples", "Mount Fuji", "Osaka Food Scene"],
    bestTime: "Mar - May",
    budget: "$80-150/day",
    rating: 4.9,
  },
  {
    name: "Thailand",
    continent: "Asia",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    description: "Tropical beaches, ancient temples, bustling markets, and delicious street food.",
    highlights: ["Bangkok Temples", "Phuket Beaches", "Chiang Mai", "Floating Markets"],
    bestTime: "Nov - Apr",
    budget: "$30-60/day",
    rating: 4.7,
  },
  {
    name: "France",
    continent: "Europe",
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/France-aVEg2oPx7eTNL8oUYmytV3xdyZB4TH.jpeg",
    description: "Art, culture, cuisine, romantic cities, and stunning countryside.",
    highlights: ["Paris", "French Riviera", "Loire Valley", "Provence"],
    bestTime: "Apr - Jun",
    budget: "$80-150/day",
    rating: 4.8,
  },
]

// Google Maps component
function GoogleMap({ country, onClose }) {
  const countryData = countryCoordinates[country]
  const attractions = destinationAttractions[country]
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    // Load Google Maps script
    if (!window.google) {
      const script = document.createElement("script")
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`
      script.async = true
      script.defer = true
      script.onload = () => setMapLoaded(true)
      document.head.appendChild(script)
    } else {
      setMapLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (mapLoaded && window.google) {
      const mapElement = document.getElementById("google-map")
      if (mapElement) {
        const map = new window.google.maps.Map(mapElement, {
          center: { lat: countryData.lat, lng: countryData.lng },
          zoom: countryData.zoom,
          styles: [
            {
              featureType: "all",
              elementType: "geometry.fill",
              stylers: [{ color: "#1e293b" }],
            },
            {
              featureType: "water",
              elementType: "geometry",
              stylers: [{ color: "#0891b2" }],
            },
            {
              featureType: "landscape",
              elementType: "geometry",
              stylers: [{ color: "#334155" }],
            },
          ],
        })

        // Add markers for each attraction
        attractions.forEach((attraction) => {
          const marker = new window.google.maps.Marker({
            position: { lat: attraction.lat, lng: attraction.lng },
            map: map,
            title: attraction.name,
            icon: {
              url:
                "data:image/svg+xml;charset=UTF-8," +
                encodeURIComponent(`
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#0891b2"/>
                </svg>
              `),
              scaledSize: new window.google.maps.Size(30, 30),
            },
          })

          const infoWindow = new window.google.maps.InfoWindow({
            content: `<div style="color: #1e293b; font-weight: 600; padding: 4px;">${attraction.name}</div>`,
          })

          marker.addListener("click", () => {
            infoWindow.open(map, marker)
          })
        })

        // Fit bounds to show all markers
        const bounds = new window.google.maps.LatLngBounds()
        attractions.forEach((attraction) => {
          bounds.extend(new window.google.maps.LatLng(attraction.lat, attraction.lng))
        })
        map.fitBounds(bounds)
      }
    }
  }, [mapLoaded, country, countryData, attractions])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-4xl bg-slate-800 rounded-lg shadow-xl border border-white/20">
        <div className="flex items-center justify-between p-4 border-b border-white/20">
          <h3 className="text-xl font-semibold text-white">Top Attractions in {country}</h3>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-white hover:bg-white/10">
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="p-4">
          <div className="aspect-video w-full bg-slate-700 rounded-lg overflow-hidden">
            <div id="google-map" className="w-full h-full"></div>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
            {attractions.map((attraction, index) => (
              <a
                key={index}
                href={`https://www.google.com/maps/search/?api=1&query=${attraction.lat},${attraction.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center p-2 bg-teal-600/20 hover:bg-teal-600/30 rounded-md transition-colors border border-teal-400/30"
              >
                <MapPin className="h-4 w-4 text-teal-400 mr-2 flex-shrink-0" />
                <span className="text-sm text-white">{attraction.name}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DestinationsPage() {
  const [selectedMap, setSelectedMap] = useState(null)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Explore Destinations</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover amazing destinations around the world. From African adventures to Asian cultures and European
            elegance.
          </p>
        </div>

        {/* Destinations Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {destinations.map((destination, index) => (
            <Card
              key={index}
              className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105"
            >
              <CardHeader className="pb-4">
                <div className="aspect-video rounded-lg overflow-hidden mb-4">
                  <Image
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl">{destination.name}</CardTitle>
                  <Badge className="bg-teal-600 text-white">{destination.continent}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300 text-sm mb-4">{destination.description}</p>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-white">{destination.rating}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-teal-400 mr-1" />
                      <span className="text-gray-300">{destination.bestTime}</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-green-400 mr-1" />
                      <span className="text-gray-300">{destination.budget}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-white font-semibold text-sm mb-2">Top Highlights:</h4>
                  <div className="flex flex-wrap gap-1">
                    {destination.highlights.slice(0, 2).map((highlight, idx) => (
                      <Badge key={idx} variant="outline" className="border-teal-400 text-teal-300 text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-2">
                  <Link href={`/plan-trip?destination=${encodeURIComponent(destination.name)}`} className="flex-1">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                      <MapPin className="mr-2 h-4 w-4" />
                      Plan Trip
                    </Button>
                  </Link>
                  <Button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={() => setSelectedMap(destination.name)}
                  >
                    <MapPin className="mr-2 h-4 w-4" />
                    View on Map
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Don't See Your Dream Destination?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Our AI assistant can help you plan trips to any destination worldwide!
          </p>
          <Link href="/plan-trip">
            <Button
              size="lg"
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-4"
            >
              Plan Custom Trip
            </Button>
          </Link>
        </div>

        {/* Google Maps Modal */}
        {selectedMap && <GoogleMap country={selectedMap} onClose={() => setSelectedMap(null)} />}
      </div>
    </div>
  )
}
