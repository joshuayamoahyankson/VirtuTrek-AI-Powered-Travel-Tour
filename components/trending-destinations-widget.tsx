"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RefreshCw, MapPin, Star, Sparkles, Globe, ChevronLeft, ChevronRight, X } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"

interface TrendingDestination {
  id: string
  name: string
  country: string
  region: string
  continent: string
  image: string
  description: string
  trendScore: number
  averageRating: number
  priceRange: string
  bestTimeToVisit: string
  highlights: string[]
  slug: string
  mapCoordinates: { lat: number; lng: number }
  landmarks: Array<{ name: string; lat: number; lng: number }>
}

// Complete destinations data with existing 6 + carefully selected new locations
const allDestinations: TrendingDestination[] = [
  // Existing 6 destinations (unchanged)
  {
    id: "1",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",
    continent: "Asia",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Tropical paradise with ancient temples, rice terraces, and pristine beaches.",
    trendScore: 94,
    averageRating: 4.9,
    priceRange: "$30-70/day",
    bestTimeToVisit: "Apr-Oct",
    highlights: ["Ubud Rice Terraces", "Tanah Lot Temple", "Seminyak Beach"],
    slug: "bali",
    mapCoordinates: { lat: -8.3405, lng: 115.092 },
    landmarks: [
      { name: "Ubud Rice Terraces", lat: -8.4095, lng: 115.2681 },
      { name: "Tanah Lot Temple", lat: -8.6211, lng: 115.0868 },
      { name: "Seminyak Beach", lat: -8.6919, lng: 115.1738 },
      { name: "Kuta Beach", lat: -8.7188, lng: 115.1692 },
      { name: "Uluwatu Temple", lat: -8.8291, lng: 115.0856 },
    ],
  },
  {
    id: "2",
    name: "Reykjavik",
    country: "Iceland",
    region: "Europe",
    continent: "Europe",
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Northern lights, geothermal wonders, and dramatic volcanic landscapes.",
    trendScore: 91,
    averageRating: 4.7,
    priceRange: "$120-200/day",
    bestTimeToVisit: "Sep-Mar (Northern Lights)",
    highlights: ["Blue Lagoon", "Golden Circle", "Northern Lights"],
    slug: "reykjavik",
    mapCoordinates: { lat: 64.1466, lng: -21.9426 },
    landmarks: [
      { name: "Blue Lagoon", lat: 63.8804, lng: -22.4495 },
      { name: "Geysir", lat: 64.3107, lng: -20.3014 },
      { name: "Gullfoss Waterfall", lat: 64.3271, lng: -20.1224 },
      { name: "Hallgrimskirkja Church", lat: 64.1421, lng: -21.9266 },
      { name: "Harpa Concert Hall", lat: 64.1502, lng: -21.9326 },
    ],
  },
  {
    id: "3",
    name: "Tulum",
    country: "Mexico",
    region: "North America",
    continent: "North America",
    image:
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Ancient Mayan ruins overlooking turquoise Caribbean waters and cenotes.",
    trendScore: 88,
    averageRating: 4.6,
    priceRange: "$60-110/day",
    bestTimeToVisit: "Nov-Apr",
    highlights: ["Mayan Ruins", "Cenotes", "Beach Clubs"],
    slug: "tulum",
    mapCoordinates: { lat: 20.2114, lng: -87.4653 },
    landmarks: [
      { name: "Tulum Ruins", lat: 20.2148, lng: -87.4286 },
      { name: "Gran Cenote", lat: 20.237, lng: -87.4647 },
      { name: "Playa Paraiso", lat: 20.1947, lng: -87.4407 },
      { name: "Cenote Dos Ojos", lat: 20.2264, lng: -87.4539 },
      { name: "Sian Ka'an Biosphere", lat: 19.5186, lng: -87.4639 },
    ],
  },
  {
    id: "4",
    name: "Zanzibar",
    country: "Tanzania",
    region: "Africa",
    continent: "Africa",
    image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Spice islands with pristine beaches, historic Stone Town, and rich Swahili culture.",
    trendScore: 85,
    averageRating: 4.5,
    priceRange: "$50-90/day",
    bestTimeToVisit: "Jun-Oct",
    highlights: ["Stone Town", "Spice Tours", "Nungwi Beach"],
    slug: "zanzibar",
    mapCoordinates: { lat: -6.1659, lng: 39.2026 },
    landmarks: [
      { name: "Stone Town", lat: -6.163, lng: 39.1921 },
      { name: "Nungwi Beach", lat: -5.7167, lng: 39.2833 },
      { name: "Spice Plantations", lat: -6.0833, lng: 39.3167 },
      { name: "Prison Island", lat: -6.1394, lng: 39.1736 },
      { name: "Jozani Forest", lat: -6.3167, lng: 39.4167 },
    ],
  },
  {
    id: "5",
    name: "Marrakech",
    country: "Morocco",
    region: "Africa",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Vibrant souks, stunning architecture, and rich Berber culture in the Red City.",
    trendScore: 89,
    averageRating: 4.6,
    priceRange: "$40-80/day",
    bestTimeToVisit: "Oct-Apr",
    highlights: ["Jemaa el-Fnaa", "Majorelle Garden", "Atlas Mountains"],
    slug: "marrakech",
    mapCoordinates: { lat: 31.6295, lng: -7.9811 },
    landmarks: [
      { name: "Jemaa el-Fnaa", lat: 31.6259, lng: -7.9893 },
      { name: "Majorelle Garden", lat: 31.6416, lng: -8.0033 },
      { name: "Bahia Palace", lat: 31.6214, lng: -7.9844 },
      { name: "Koutoubia Mosque", lat: 31.6248, lng: -7.9928 },
      { name: "Saadian Tombs", lat: 31.6169, lng: -7.9889 },
    ],
  },
  {
    id: "6",
    name: "Patagonia",
    country: "Chile/Argentina",
    region: "South America",
    continent: "South America",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Dramatic landscapes, glaciers, and pristine wilderness at the end of the world.",
    trendScore: 87,
    averageRating: 4.8,
    priceRange: "$70-120/day",
    bestTimeToVisit: "Nov-Mar",
    highlights: ["Torres del Paine", "Perito Moreno Glacier", "Fitz Roy"],
    slug: "patagonia",
    mapCoordinates: { lat: -50.9423, lng: -73.4068 },
    landmarks: [
      { name: "Torres del Paine", lat: -50.9423, lng: -73.4068 },
      { name: "Perito Moreno Glacier", lat: -50.4686, lng: -73.0536 },
      { name: "Mount Fitz Roy", lat: -49.2708, lng: -73.0458 },
      { name: "El Calafate", lat: -50.3376, lng: -72.2648 },
      { name: "Ushuaia", lat: -54.8019, lng: -68.303 },
    ],
  },

  // High-quality additions that match existing structure
  {
    id: "7",
    name: "Kyoto",
    country: "Japan",
    region: "Asia",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Ancient temples, traditional gardens, and cherry blossoms in Japan's cultural heart.",
    trendScore: 95,
    averageRating: 4.8,
    priceRange: "$80-150/day",
    bestTimeToVisit: "Mar-May, Oct-Nov",
    highlights: ["Fushimi Inari Shrine", "Bamboo Grove", "Kiyomizu Temple"],
    slug: "kyoto",
    mapCoordinates: { lat: 35.0116, lng: 135.7681 },
    landmarks: [
      { name: "Fushimi Inari Shrine", lat: 34.9671, lng: 135.7727 },
      { name: "Arashiyama Bamboo Grove", lat: 35.0094, lng: 135.6668 },
      { name: "Kiyomizu Temple", lat: 34.9949, lng: 135.7849 },
      { name: "Golden Pavilion", lat: 35.0394, lng: 135.7292 },
      { name: "Gion District", lat: 35.0028, lng: 135.7751 },
    ],
  },
  {
    id: "8",
    name: "Cape Town",
    country: "South Africa",
    region: "Africa",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    description: "Stunning coastal city with Table Mountain, wine regions, and rich history.",
    trendScore: 92,
    averageRating: 4.8,
    priceRange: "$45-85/day",
    bestTimeToVisit: "Nov-Mar",
    highlights: ["Table Mountain", "V&A Waterfront", "Cape Winelands"],
    slug: "cape-town",
    mapCoordinates: { lat: -33.9249, lng: 18.4241 },
    landmarks: [
      { name: "Table Mountain", lat: -33.9628, lng: 18.4098 },
      { name: "V&A Waterfront", lat: -33.9017, lng: 18.4197 },
      { name: "Robben Island", lat: -33.8066, lng: 18.3662 },
      { name: "Boulders Beach", lat: -34.1976, lng: 18.4511 },
      { name: "Cape Point", lat: -34.3587, lng: 18.4497 },
    ],
  },
]

const regions = ["All Regions", "Africa", "Asia", "Europe", "North America", "Oceania", "South America"]

const LoadingShimmer = () => (
  <div className="animate-pulse">
    <div className="aspect-[4/3] bg-gray-300/20 rounded-lg mb-4"></div>
    <div className="h-4 bg-gray-300/20 rounded mb-2"></div>
    <div className="h-3 bg-gray-300/20 rounded mb-2"></div>
    <div className="h-3 bg-gray-300/20 rounded w-3/4"></div>
  </div>
)

interface GoogleMapModalProps {
  destination: TrendingDestination
  isOpen: boolean
  onClose: () => void
}

const GoogleMapModal = ({ destination, isOpen, onClose }: GoogleMapModalProps) => {
  useEffect(() => {
    if (!isOpen) return

    const script = document.createElement("script")
    script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`
    script.async = true
    script.defer = true

    script.onload = () => {
      const map = new (window as any).google.maps.Map(document.getElementById("google-map"), {
        zoom: 10,
        center: destination.mapCoordinates,
        styles: [
          {
            featureType: "water",
            elementType: "geometry",
            stylers: [{ color: "#0f4c75" }],
          },
          {
            featureType: "landscape",
            elementType: "geometry",
            stylers: [{ color: "#1a365d" }],
          },
        ],
      })

      // Add markers for landmarks
      destination.landmarks.forEach((landmark) => {
        const marker = new (window as any).google.maps.Marker({
          position: { lat: landmark.lat, lng: landmark.lng },
          map: map,
          title: landmark.name,
          icon: {
            url:
              "data:image/svg+xml;charset=UTF-8," +
              encodeURIComponent(`
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="12" fill="#0d9488" stroke="#ffffff" strokeWidth="2"/>
                <circle cx="16" cy="16" r="4" fill="#ffffff"/>
              </svg>
            `),
            scaledSize: new (window as any).google.maps.Size(32, 32),
          },
        })

        const infoWindow = new (window as any).google.maps.InfoWindow({
          content: `<div style="color: #1e293b; font-weight: 600; padding: 4px;">${landmark.name}</div>`,
        })

        marker.addListener("click", () => {
          infoWindow.open(map, marker)
        })
      })

      // Fit bounds to show all landmarks
      const bounds = new (window as any).google.maps.LatLngBounds()
      destination.landmarks.forEach((landmark) => {
        bounds.extend(new (window as any).google.maps.LatLng(landmark.lat, landmark.lng))
      })
      map.fitBounds(bounds)
    }

    document.head.appendChild(script)

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script)
      }
    }
  }, [isOpen, destination])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-4xl h-[80vh] relative">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-xl font-bold text-gray-900">{destination.name} - Key Attractions</h3>
          <Button onClick={onClose} variant="outline" size="sm" className="hover:bg-gray-100 bg-transparent">
            <X className="h-4 w-4" />
          </Button>
        </div>
        <div id="google-map" className="w-full h-[calc(100%-80px)] rounded-b-lg"></div>
      </div>
    </div>
  )
}

export function TrendingDestinationsWidget() {
  const [destinations, setDestinations] = useState<TrendingDestination[]>([])
  const [filteredDestinations, setFilteredDestinations] = useState<TrendingDestination[]>([])
  const [selectedRegion, setSelectedRegion] = useState("All Regions")
  const [isLoading, setIsLoading] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedDestination, setSelectedDestination] = useState<TrendingDestination | null>(null)
  const [isMapOpen, setIsMapOpen] = useState(false)

  // Simulate API call
  const fetchTrendingDestinations = async () => {
    setIsLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      let selected: TrendingDestination[]

      if (selectedRegion === "All Regions") {
        // Randomly select 6 destinations from all continents
        const shuffled = [...allDestinations].sort(() => 0.5 - Math.random())
        selected = shuffled.slice(0, 6)
      } else {
        // Filter by continent and show all destinations from that continent
        selected = allDestinations.filter((dest) => dest.continent === selectedRegion)
      }

      setDestinations(selected)
      setFilteredDestinations(selected)
    } catch (err) {
      setError("Failed to fetch trending destinations. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await fetchTrendingDestinations()
    setIsRefreshing(false)
    setCurrentIndex(0)
  }

  const filterByRegion = (region: string) => {
    setSelectedRegion(region)
    setCurrentIndex(0)
    fetchTrendingDestinations()
  }

  const scrollLeft = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1))
  }

  const scrollRight = () => {
    setCurrentIndex((prev) => Math.min(filteredDestinations.length - 1, prev + 1))
  }

  const openMap = (destination: TrendingDestination) => {
    setSelectedDestination(destination)
    setIsMapOpen(true)
  }

  const closeMap = () => {
    setIsMapOpen(false)
    setSelectedDestination(null)
  }

  useEffect(() => {
    fetchTrendingDestinations()
  }, [])

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-2xl">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div className="flex items-center space-x-3 mb-4 sm:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Trending Destinations</h2>
                <p className="text-gray-300 text-sm">AI-curated hotspots based on current travel trends</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Select value={selectedRegion} onValueChange={filterByRegion}>
                <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                  <Globe className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-800 border-slate-700">
                  {regions.map((region) => (
                    <SelectItem key={region} value={region} className="text-white hover:bg-slate-700">
                      {region}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                onClick={handleRefresh}
                disabled={isLoading || isRefreshing}
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
                Refresh
              </Button>
            </div>
          </div>

          {/* Error State */}
          {error && (
            <div className="bg-red-500/20 border border-red-500/30 rounded-lg p-4 mb-6">
              <p className="text-red-200">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {[...Array(6)].map((_, i) => (
                <LoadingShimmer key={i} />
              ))}
            </div>
          ) : (
            <>
              {/* Desktop Grid */}
              <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                {filteredDestinations.map((destination) => (
                  <Card
                    key={destination.id}
                    className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl group"
                  >
                    <CardContent className="p-0">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
                        <Image
                          src={destination.image || "/placeholder.svg"}
                          alt={destination.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute top-3 right-3">
                          <div className="bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                            <Star className="h-3 w-3 text-yellow-400" />
                            <span className="text-white text-xs font-semibold">{destination.averageRating}</span>
                          </div>
                        </div>
                        <div className="absolute top-3 left-3">
                          <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full px-2 py-1">
                            <span className="text-white text-xs font-semibold">#{destination.trendScore}</span>
                          </div>
                        </div>
                      </div>

                      <div className="p-4">
                        <div className="flex items-center space-x-1 mb-2">
                          <MapPin className="h-3 w-3 text-teal-400" />
                          <span className="text-white font-semibold text-sm">{destination.name}</span>
                          <span className="text-gray-400 text-xs">• {destination.country}</span>
                        </div>

                        <p className="text-gray-300 text-xs mb-3 line-clamp-2">{destination.description}</p>

                        <div className="space-y-2 mb-4">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-400">Budget:</span>
                            <span className="text-teal-300">{destination.priceRange}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-400">Best Time:</span>
                            <span className="text-teal-300">{destination.bestTimeToVisit}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Link href={`/destination/${destination.slug}`}>
                            <Button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white text-xs py-2 shadow-lg hover:shadow-xl transition-all duration-300">
                              Learn More
                            </Button>
                          </Link>
                          <Button
                            onClick={() => openMap(destination)}
                            variant="outline"
                            className="w-full border-white/20 text-white hover:bg-white/10 text-xs py-2 bg-transparent"
                          >
                            <MapPin className="h-3 w-3 mr-1" />
                            View on Map
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Mobile Horizontal Scroll */}
              <div className="sm:hidden">
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <Button
                      onClick={scrollLeft}
                      disabled={currentIndex === 0}
                      variant="outline"
                      size="sm"
                      className="border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-white text-sm">
                      {currentIndex + 1} of {filteredDestinations.length}
                    </span>
                    <Button
                      onClick={scrollRight}
                      disabled={currentIndex === filteredDestinations.length - 1}
                      variant="outline"
                      size="sm"
                      className="border-white/20 text-white hover:bg-white/10 disabled:opacity-50 bg-transparent"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="overflow-hidden">
                    <div
                      className="flex transition-transform duration-300 ease-in-out"
                      style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                      {filteredDestinations.map((destination) => (
                        <div key={destination.id} className="w-full flex-shrink-0 px-2">
                          <Card className="bg-white/5 backdrop-blur-sm border-white/10 hover:bg-white/10 transition-all duration-300 shadow-lg">
                            <CardContent className="p-0">
                              <div className="relative aspect-[4/3] overflow-hidden rounded-t-lg">
                                <Image
                                  src={destination.image || "/placeholder.svg"}
                                  alt={destination.name}
                                  fill
                                  className="object-cover"
                                />
                                <div className="absolute top-3 right-3">
                                  <div className="bg-black/60 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
                                    <Star className="h-3 w-3 text-yellow-400" />
                                    <span className="text-white text-xs font-semibold">
                                      {destination.averageRating}
                                    </span>
                                  </div>
                                </div>
                                <div className="absolute top-3 left-3">
                                  <div className="bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full px-2 py-1">
                                    <span className="text-white text-xs font-semibold">#{destination.trendScore}</span>
                                  </div>
                                </div>
                              </div>

                              <div className="p-4">
                                <div className="flex items-center space-x-1 mb-2">
                                  <MapPin className="h-4 w-4 text-teal-400" />
                                  <span className="text-white font-semibold">{destination.name}</span>
                                  <span className="text-gray-400 text-sm">• {destination.country}</span>
                                </div>

                                <p className="text-gray-300 text-sm mb-4">{destination.description}</p>

                                <div className="space-y-2 mb-4">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Budget:</span>
                                    <span className="text-teal-300">{destination.priceRange}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Best Time:</span>
                                    <span className="text-teal-300">{destination.bestTimeToVisit}</span>
                                  </div>
                                </div>

                                <div className="space-y-2">
                                  <Link href={`/destination/${destination.slug}`}>
                                    <Button className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                                      Learn More
                                    </Button>
                                  </Link>
                                  <Button
                                    onClick={() => openMap(destination)}
                                    variant="outline"
                                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                                  >
                                    <MapPin className="h-4 w-4 mr-2" />
                                    View on Map
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Empty State */}
          {!isLoading && filteredDestinations.length === 0 && (
            <div className="text-center py-12">
              <Globe className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-300">No destinations found for the selected region.</p>
              <Button
                onClick={() => filterByRegion("All Regions")}
                className="mt-4 bg-teal-600 hover:bg-teal-700 text-white"
              >
                Show All Destinations
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Google Maps Modal */}
      {selectedDestination && (
        <GoogleMapModal destination={selectedDestination} isOpen={isMapOpen} onClose={closeMap} />
      )}
    </div>
  )
}
