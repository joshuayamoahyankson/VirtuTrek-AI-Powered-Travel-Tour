import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Clock, DollarSign, Camera, Utensils, Plane, Shield, Calendar, Users } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"
import { notFound } from "next/navigation"

interface DestinationData {
  name: string
  country: string
  continent: string
  image: string
  heroImage: string
  description: string
  longDescription: string
  highlights: string[]
  bestTime: string
  budget: string
  rating: number
  currency: string
  language: string
  timeZone: string
  climate: string
  population: string
  attractions: Array<{
    name: string
    description: string
    image: string
    category: string
  }>
  cuisine: Array<{
    dish: string
    description: string
    price: string
  }>
  accommodation: Array<{
    type: string
    name: string
    description: string
    priceRange: string
  }>
  transportation: Array<{
    type: string
    description: string
    cost: string
  }>
  culturalTips: string[]
  safetyTips: string[]
  packingList: string[]
  visaInfo: string
}

const destinationsData: { [key: string]: DestinationData } = {
  bali: {
    name: "Bali",
    country: "Indonesia",
    continent: "Asia",
    image:
      "https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Tropical paradise with ancient temples, rice terraces, and pristine beaches.",
    longDescription:
      "Bali, the Island of the Gods, is Indonesia's most famous destination, offering a perfect blend of spiritual culture, stunning landscapes, and tropical luxury. From the emerald rice terraces of Ubud to the pristine beaches of Seminyak, Bali captivates visitors with its Hindu temples, vibrant arts scene, and warm hospitality.",
    highlights: [
      "Ubud Rice Terraces",
      "Tanah Lot Temple",
      "Seminyak Beach",
      "Mount Batur Sunrise",
      "Monkey Forest Sanctuary",
    ],
    bestTime: "April - October (Dry Season)",
    budget: "$30-70/day",
    rating: 4.9,
    currency: "Indonesian Rupiah (IDR)",
    language: "Indonesian, Balinese",
    timeZone: "UTC+8 (WITA)",
    climate: "Tropical, 26-30°C year-round",
    population: "4.3 million",
    attractions: [
      {
        name: "Ubud Rice Terraces",
        description: "UNESCO World Heritage site with stunning emerald rice paddies",
        image:
          "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Tanah Lot Temple",
        description: "Iconic sea temple perched on a rock formation",
        image:
          "https://images.unsplash.com/photo-1555400082-6e5b3f0e5e5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
      {
        name: "Mount Batur",
        description: "Active volcano perfect for sunrise trekking",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Adventure",
      },
    ],
    cuisine: [
      { dish: "Nasi Goreng", description: "Indonesian fried rice with vegetables and protein", price: "$2-5" },
      { dish: "Rendang", description: "Slow-cooked beef in coconut milk and spices", price: "$3-7" },
      { dish: "Gado-Gado", description: "Mixed vegetable salad with peanut sauce", price: "$2-4" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel/Guesthouse",
        description: "Clean, basic accommodation",
        priceRange: "$10-25/night",
      },
      {
        type: "Mid-range",
        name: "Boutique Hotel",
        description: "Comfortable with pool and amenities",
        priceRange: "$40-80/night",
      },
      {
        type: "Luxury",
        name: "Resort Villa",
        description: "Private villa with infinity pool",
        priceRange: "$150-500/night",
      },
    ],
    transportation: [
      { type: "Scooter Rental", description: "Most popular way to get around", cost: "$5-8/day" },
      { type: "Private Driver", description: "Comfortable for day trips", cost: "$25-40/day" },
      { type: "Taxi/Grab", description: "Convenient for short distances", cost: "$2-10/trip" },
    ],
    culturalTips: [
      "Dress modestly when visiting temples",
      "Remove shoes before entering homes and temples",
      "Use your right hand for giving and receiving",
      "Respect local customs during religious ceremonies",
    ],
    safetyTips: [
      "Be cautious when riding scooters",
      "Drink bottled water",
      "Watch for pickpockets in tourist areas",
      "Check weather conditions before outdoor activities",
    ],
    packingList: [
      "Light, breathable clothing",
      "Sunscreen and hat",
      "Insect repellent",
      "Comfortable walking shoes",
      "Sarong for temple visits",
      "Waterproof bag",
    ],
    visaInfo: "Most nationalities can enter visa-free for 30 days. Passport must be valid for 6 months.",
  },
  kyoto: {
    name: "Kyoto",
    country: "Japan",
    continent: "Asia",
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Ancient temples, traditional gardens, and cherry blossoms in Japan's cultural heart.",
    longDescription:
      "Kyoto, the former imperial capital of Japan, is a city where ancient traditions seamlessly blend with modern life. Home to over 2,000 temples and shrines, traditional wooden houses, and meticulously maintained gardens, Kyoto offers visitors an authentic glimpse into Japan's rich cultural heritage.",
    highlights: ["Fushimi Inari Shrine", "Bamboo Grove", "Kiyomizu-dera Temple", "Gion District", "Philosopher's Path"],
    bestTime: "March-May (Cherry Blossoms), October-November (Fall Colors)",
    budget: "$80-150/day",
    rating: 4.8,
    currency: "Japanese Yen (JPY)",
    language: "Japanese",
    timeZone: "UTC+9 (JST)",
    climate: "Humid subtropical, four distinct seasons",
    population: "1.46 million",
    attractions: [
      {
        name: "Fushimi Inari Shrine",
        description: "Famous for thousands of vermillion torii gates",
        image:
          "https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
      {
        name: "Arashiyama Bamboo Grove",
        description: "Enchanting bamboo forest walkway",
        image:
          "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Kiyomizu-dera Temple",
        description: "UNESCO World Heritage wooden temple with city views",
        image:
          "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
    ],
    cuisine: [
      { dish: "Kaiseki", description: "Traditional multi-course Japanese dinner", price: "$80-200" },
      { dish: "Ramen", description: "Rich noodle soup with various toppings", price: "$8-15" },
      { dish: "Matcha & Wagashi", description: "Traditional tea ceremony sweets", price: "$5-12" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Capsule Hotel",
        description: "Unique Japanese sleeping pods",
        priceRange: "$25-40/night",
      },
      {
        type: "Mid-range",
        name: "Business Hotel",
        description: "Clean, efficient accommodation",
        priceRange: "$60-120/night",
      },
      {
        type: "Luxury",
        name: "Traditional Ryokan",
        description: "Traditional inn with tatami mats",
        priceRange: "$200-600/night",
      },
    ],
    transportation: [
      { type: "City Bus", description: "Extensive bus network", cost: "$2.30/ride" },
      { type: "Subway", description: "Efficient underground system", cost: "$1.50-3/ride" },
      { type: "Bicycle Rental", description: "Great for exploring the city", cost: "$10-15/day" },
    ],
    culturalTips: [
      "Bow when greeting people",
      "Remove shoes when entering homes and temples",
      "Don't eat or drink while walking",
      "Be quiet on public transportation",
    ],
    safetyTips: [
      "Japan is very safe, but stay aware",
      "Carry cash as many places don't accept cards",
      "Learn basic Japanese phrases",
      "Respect photography rules at temples",
    ],
    packingList: [
      "Comfortable walking shoes",
      "Layers for changing weather",
      "Portable umbrella",
      "Cash wallet",
      "Portable phone charger",
      "Respectful temple attire",
    ],
    visaInfo: "Many nationalities can enter visa-free for 90 days. Check specific requirements for your country.",
  },
  tulum: {
    name: "Tulum",
    country: "Mexico",
    continent: "North America",
    image:
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Ancient Mayan ruins overlooking turquoise Caribbean waters and cenotes.",
    longDescription:
      "Tulum is a magical destination on Mexico's Caribbean coast, where ancient Mayan ruins perch dramatically on clifftops overlooking pristine white sand beaches and crystal-clear turquoise waters. This bohemian paradise combines rich history, natural beauty, and modern eco-luxury.",
    highlights: ["Mayan Ruins", "Gran Cenote", "Tulum Beach", "Sian Ka'an Biosphere", "Beach Clubs"],
    bestTime: "November - April (Dry Season)",
    budget: "$60-110/day",
    rating: 4.6,
    currency: "Mexican Peso (MXN)",
    language: "Spanish",
    timeZone: "UTC-5 (EST)",
    climate: "Tropical, 24-30°C year-round",
    population: "46,000",
    attractions: [
      {
        name: "Tulum Archaeological Site",
        description: "13th-century Mayan ruins overlooking the Caribbean",
        image:
          "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
      {
        name: "Gran Cenote",
        description: "Crystal-clear freshwater sinkhole perfect for swimming",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Sian Ka'an Biosphere",
        description: "UNESCO World Heritage nature reserve",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
    ],
    cuisine: [
      { dish: "Cochinita Pibil", description: "Slow-roasted pork in banana leaves", price: "$8-12" },
      { dish: "Ceviche", description: "Fresh fish marinated in lime juice", price: "$10-15" },
      { dish: "Tacos al Pastor", description: "Marinated pork tacos with pineapple", price: "$2-4 each" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel/Cabana",
        description: "Eco-friendly basic accommodation",
        priceRange: "$20-40/night",
      },
      {
        type: "Mid-range",
        name: "Boutique Hotel",
        description: "Stylish beachfront properties",
        priceRange: "$80-150/night",
      },
      {
        type: "Luxury",
        name: "Eco-Resort",
        description: "Sustainable luxury with private beach",
        priceRange: "$300-800/night",
      },
    ],
    transportation: [
      { type: "Bicycle", description: "Best way to get around town", cost: "$10-15/day" },
      { type: "Colectivo", description: "Shared van to nearby destinations", cost: "$2-5/trip" },
      { type: "Taxi", description: "Convenient but more expensive", cost: "$10-25/trip" },
    ],
    culturalTips: [
      "Learn basic Spanish phrases",
      "Respect Mayan cultural sites",
      "Tip 10-15% at restaurants",
      "Bargain respectfully at markets",
    ],
    safetyTips: [
      "Use reef-safe sunscreen",
      "Stay hydrated in the heat",
      "Be cautious swimming in cenotes",
      "Keep valuables secure at the beach",
    ],
    packingList: [
      "Reef-safe sunscreen",
      "Swimwear and cover-ups",
      "Water shoes for cenotes",
      "Insect repellent",
      "Light, breathable clothing",
      "Waterproof phone case",
    ],
    visaInfo: "Most nationalities can enter Mexico visa-free for 180 days. Passport must be valid for 6 months.",
  },
  santorini: {
    name: "Santorini",
    country: "Greece",
    continent: "Europe",
    image:
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Stunning sunsets, white-washed buildings, and crystal-clear Aegean waters.",
    longDescription:
      "Santorini, one of Greece's most iconic islands, is famous for its dramatic cliffs, stunning sunsets, and distinctive white-washed buildings with blue domes. This volcanic island in the Aegean Sea offers a perfect blend of natural beauty, ancient history, and romantic atmosphere.",
    highlights: ["Oia Sunset", "Red Beach", "Wine Tasting", "Fira Town", "Ancient Akrotiri"],
    bestTime: "April - June, September - October",
    budget: "$100-200/day",
    rating: 4.7,
    currency: "Euro (EUR)",
    language: "Greek",
    timeZone: "UTC+2 (EET)",
    climate: "Mediterranean, 15-28°C",
    population: "15,550",
    attractions: [
      {
        name: "Oia Village",
        description: "Famous for the world's most beautiful sunsets",
        image:
          "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
      {
        name: "Red Beach",
        description: "Unique red volcanic sand beach",
        image:
          "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Ancient Akrotiri",
        description: "Preserved Minoan Bronze Age settlement",
        image:
          "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
    ],
    cuisine: [
      { dish: "Moussaka", description: "Layered eggplant and meat casserole", price: "$12-18" },
      { dish: "Fresh Seafood", description: "Grilled octopus, sea bream, and lobster", price: "$20-35" },
      { dish: "Fava", description: "Traditional yellow split pea puree", price: "$8-12" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Traditional Guesthouse",
        description: "Simple rooms with basic amenities",
        priceRange: "$40-80/night",
      },
      {
        type: "Mid-range",
        name: "Cave Hotel",
        description: "Traditional cave houses with modern comfort",
        priceRange: "$120-250/night",
      },
      {
        type: "Luxury",
        name: "Infinity Pool Resort",
        description: "Luxury resort with caldera views",
        priceRange: "$400-1200/night",
      },
    ],
    transportation: [
      { type: "ATV Rental", description: "Popular way to explore the island", cost: "$25-35/day" },
      { type: "Bus", description: "Public transportation between towns", cost: "$2-4/trip" },
      { type: "Taxi", description: "Convenient but expensive", cost: "$15-30/trip" },
    ],
    culturalTips: [
      "Respect local customs and dress codes",
      "Learn basic Greek greetings",
      "Tipping 10-15% is customary",
      "Siesta time is 2-5 PM, many shops close",
    ],
    safetyTips: [
      "Wear comfortable shoes on cobblestone streets",
      "Stay hydrated in summer heat",
      "Be cautious near cliff edges",
      "Book accommodations well in advance",
    ],
    packingList: [
      "Comfortable walking shoes",
      "Sun protection (hat, sunscreen)",
      "Light layers for evening",
      "Camera for sunsets",
      "Swimwear",
      "Dressy outfit for dinner",
    ],
    visaInfo: "EU citizens can enter freely. Most other nationalities can visit visa-free for 90 days within 180 days.",
  },
  marrakech: {
    name: "Marrakech",
    country: "Morocco",
    continent: "Africa",
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Vibrant souks, stunning architecture, and rich Berber culture in the Red City.",
    longDescription:
      "Marrakech, known as the 'Red City' for its distinctive red sandstone buildings, is a sensory feast of colors, sounds, and aromas. This imperial city offers an authentic taste of Morocco with its bustling medina, magnificent palaces, and the dramatic backdrop of the Atlas Mountains.",
    highlights: ["Jemaa el-Fnaa", "Majorelle Garden", "Atlas Mountains", "Bahia Palace", "Souks"],
    bestTime: "October - April (Cooler weather)",
    budget: "$40-80/day",
    rating: 4.6,
    currency: "Moroccan Dirham (MAD)",
    language: "Arabic, Berber, French",
    timeZone: "UTC+1 (WET)",
    climate: "Semi-arid, hot summers, mild winters",
    population: "928,850",
    attractions: [
      {
        name: "Jemaa el-Fnaa",
        description: "Famous main square with street performers and food stalls",
        image:
          "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
      {
        name: "Majorelle Garden",
        description: "Beautiful botanical garden with vibrant blue buildings",
        image:
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Bahia Palace",
        description: "19th-century palace with stunning Islamic architecture",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
    ],
    cuisine: [
      { dish: "Tagine", description: "Slow-cooked stew in traditional clay pot", price: "$5-10" },
      { dish: "Couscous", description: "Traditional Friday dish with vegetables and meat", price: "$6-12" },
      { dish: "Mint Tea", description: "Sweet traditional Moroccan tea", price: "$1-3" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel/Guesthouse",
        description: "Basic accommodation in the medina",
        priceRange: "$15-30/night",
      },
      {
        type: "Mid-range",
        name: "Traditional Riad",
        description: "Authentic Moroccan house with courtyard",
        priceRange: "$50-120/night",
      },
      {
        type: "Luxury",
        name: "Luxury Riad/Resort",
        description: "High-end traditional accommodation",
        priceRange: "$200-500/night",
      },
    ],
    transportation: [
      { type: "Petit Taxi", description: "Small taxis for city travel", cost: "$2-5/trip" },
      { type: "Horse Carriage", description: "Traditional way to see the city", cost: "$10-20/hour" },
      { type: "Walking", description: "Best way to explore the medina", cost: "Free" },
    ],
    culturalTips: [
      "Dress modestly, especially in religious areas",
      "Bargaining is expected in souks",
      "Remove shoes when entering homes",
      "Use right hand for eating and greeting",
    ],
    safetyTips: [
      "Stay aware in crowded souks",
      "Drink bottled water",
      "Be cautious of unofficial guides",
      "Keep valuables secure",
    ],
    packingList: [
      "Modest clothing covering arms and legs",
      "Comfortable walking shoes",
      "Scarf for women (head covering)",
      "Sunscreen and hat",
      "Hand sanitizer",
      "Small backpack for souks",
    ],
    visaInfo: "Most nationalities can enter Morocco visa-free for 90 days. Passport must be valid for 6 months.",
  },
  patagonia: {
    name: "Patagonia",
    country: "Chile/Argentina",
    continent: "South America",
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Dramatic landscapes, glaciers, and pristine wilderness at the end of the world.",
    longDescription:
      "Patagonia, shared between Chile and Argentina, represents one of Earth's last great wilderness frontiers. This vast region offers dramatic landscapes from towering granite peaks and ancient glaciers to endless steppes and pristine lakes, making it a paradise for adventure seekers and nature lovers.",
    highlights: ["Torres del Paine", "Perito Moreno Glacier", "Fitz Roy", "Ushuaia", "Bariloche"],
    bestTime: "November - March (Summer season)",
    budget: "$70-120/day",
    rating: 4.8,
    currency: "Chilean Peso (CLP) / Argentine Peso (ARS)",
    language: "Spanish",
    timeZone: "UTC-3 (ART/CLST)",
    climate: "Subpolar oceanic, windy, 5-15°C",
    population: "2 million (entire region)",
    attractions: [
      {
        name: "Torres del Paine National Park",
        description: "Iconic granite towers and pristine wilderness",
        image:
          "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Perito Moreno Glacier",
        description: "Massive advancing glacier in Los Glaciares National Park",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Mount Fitz Roy",
        description: "Challenging peak popular with climbers and hikers",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Adventure",
      },
    ],
    cuisine: [
      { dish: "Asado", description: "Traditional Argentine barbecue", price: "$15-25" },
      { dish: "Empanadas", description: "Stuffed pastries with various fillings", price: "$3-6" },
      { dish: "King Crab", description: "Fresh seafood from southern waters", price: "$25-40" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel/Camping",
        description: "Basic accommodation and camping sites",
        priceRange: "$20-40/night",
      },
      {
        type: "Mid-range",
        name: "Lodge/Hotel",
        description: "Comfortable mountain lodges",
        priceRange: "$80-150/night",
      },
      {
        type: "Luxury",
        name: "Eco-Lodge",
        description: "High-end sustainable accommodation",
        priceRange: "$300-800/night",
      },
    ],
    transportation: [
      { type: "Rental Car", description: "Best way to explore the region", cost: "$40-80/day" },
      { type: "Bus", description: "Long-distance bus services", cost: "$20-50/trip" },
      { type: "Domestic Flights", description: "Quick travel between cities", cost: "$100-300/flight" },
    ],
    culturalTips: [
      "Learn basic Spanish phrases",
      "Respect indigenous Mapuche culture",
      "Tipping 10% is standard",
      "Mate tea is a social tradition",
    ],
    safetyTips: [
      "Weather can change rapidly",
      "Inform someone of hiking plans",
      "Carry emergency supplies",
      "Respect wildlife and nature",
    ],
    packingList: [
      "Waterproof jacket and pants",
      "Warm layers and fleece",
      "Sturdy hiking boots",
      "Sun protection",
      "Headlamp and batteries",
      "First aid kit",
    ],
    visaInfo:
      "Most nationalities can enter Chile and Argentina visa-free for 90 days. Check specific requirements for your country.",
  },
  zanzibar: {
    name: "Zanzibar",
    country: "Tanzania",
    continent: "Africa",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Spice islands with pristine beaches, historic Stone Town, and rich Swahili culture.",
    longDescription:
      "Zanzibar, the 'Spice Island' of Tanzania, is a tropical paradise where African, Arab, and Indian cultures blend seamlessly. This archipelago offers pristine white sand beaches, crystal-clear waters, historic Stone Town, and aromatic spice plantations that have attracted traders for centuries.",
    highlights: ["Stone Town", "Spice Tours", "Nungwi Beach", "Prison Island", "Jozani Forest"],
    bestTime: "June - October (Dry season)",
    budget: "$50-90/day",
    rating: 4.5,
    currency: "Tanzanian Shilling (TZS)",
    language: "Swahili, English",
    timeZone: "UTC+3 (EAT)",
    climate: "Tropical, 24-32°C year-round",
    population: "1.7 million",
    attractions: [
      {
        name: "Stone Town",
        description: "UNESCO World Heritage historic center",
        image:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "History",
      },
      {
        name: "Nungwi Beach",
        description: "Pristine white sand beach with clear waters",
        image:
          "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Beach",
      },
      {
        name: "Spice Plantations",
        description: "Tour aromatic spice farms and learn about cultivation",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
    ],
    cuisine: [
      { dish: "Zanzibar Pizza", description: "Unique street food with various fillings", price: "$3-5" },
      { dish: "Seafood Curry", description: "Fresh fish in coconut curry sauce", price: "$8-15" },
      { dish: "Urojo Soup", description: "Traditional Zanzibari soup with spices", price: "$2-4" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Guesthouse",
        description: "Simple accommodation in Stone Town",
        priceRange: "$20-40/night",
      },
      {
        type: "Mid-range",
        name: "Beach Hotel",
        description: "Comfortable beachfront properties",
        priceRange: "$60-120/night",
      },
      {
        type: "Luxury",
        name: "Beach Resort",
        description: "High-end resorts with full amenities",
        priceRange: "$200-600/night",
      },
    ],
    transportation: [
      { type: "Dala Dala", description: "Local minibus transport", cost: "$0.50-2/trip" },
      { type: "Taxi", description: "Private taxi services", cost: "$10-25/trip" },
      { type: "Rental Scooter", description: "Popular for exploring the island", cost: "$15-25/day" },
    ],
    culturalTips: [
      "Dress modestly, especially in Stone Town",
      "Respect Islamic customs and traditions",
      "Bargain respectfully in markets",
      "Learn basic Swahili greetings",
    ],
    safetyTips: [
      "Be cautious swimming during high tide",
      "Use reef-safe sunscreen",
      "Drink bottled water",
      "Keep valuables secure at the beach",
    ],
    packingList: [
      "Light, breathable clothing",
      "Modest clothing for cultural sites",
      "Reef-safe sunscreen",
      "Insect repellent",
      "Swimwear",
      "Comfortable sandals",
    ],
    visaInfo:
      "Most nationalities need a visa for Tanzania. Visa on arrival available for $50 USD. Yellow fever vaccination required.",
  },
  reykjavik: {
    name: "Reykjavik",
    country: "Iceland",
    continent: "Europe",
    image:
      "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    heroImage:
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    description: "Northern lights, geothermal wonders, and dramatic volcanic landscapes.",
    longDescription:
      "Reykjavik, the world's northernmost capital, is a vibrant city that serves as the gateway to Iceland's natural wonders. Known for its colorful houses, thriving arts scene, and proximity to geothermal attractions, it's the perfect base for exploring glaciers, volcanoes, and the magical Northern Lights.",
    highlights: ["Blue Lagoon", "Golden Circle", "Northern Lights", "Hallgrimskirkja", "Harpa Concert Hall"],
    bestTime: "September - March (Northern Lights), June - August (Midnight Sun)",
    budget: "$120-200/day",
    rating: 4.7,
    currency: "Icelandic Króna (ISK)",
    language: "Icelandic",
    timeZone: "UTC+0 (GMT)",
    climate: "Subarctic oceanic, 0-15°C",
    population: "131,136",
    attractions: [
      {
        name: "Blue Lagoon",
        description: "Famous geothermal spa with milky blue waters",
        image:
          "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Golden Circle",
        description: "Popular route including Geysir, Gullfoss, and Thingvellir",
        image:
          "https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Nature",
      },
      {
        name: "Hallgrimskirkja",
        description: "Iconic church with panoramic city views",
        image:
          "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
        category: "Culture",
      },
    ],
    cuisine: [
      { dish: "Fresh Seafood", description: "Langoustine, cod, and Arctic char", price: "$25-40" },
      { dish: "Lamb", description: "Traditional Icelandic lamb dishes", price: "$30-50" },
      { dish: "Skyr", description: "Traditional Icelandic yogurt", price: "$3-5" },
    ],
    accommodation: [
      {
        type: "Budget",
        name: "Hostel",
        description: "Shared accommodation with basic amenities",
        priceRange: "$40-80/night",
      },
      {
        type: "Mid-range",
        name: "Guesthouse",
        description: "Comfortable private rooms",
        priceRange: "$100-180/night",
      },
      {
        type: "Luxury",
        name: "Design Hotel",
        description: "High-end hotels with modern amenities",
        priceRange: "$250-500/night",
      },
    ],
    transportation: [
      { type: "City Bus", description: "Efficient public transportation", cost: "$4-6/trip" },
      { type: "Rental Car", description: "Best for exploring outside the city", cost: "$50-100/day" },
      { type: "Tour Bus", description: "Organized tours to attractions", cost: "$50-150/tour" },
    ],
    culturalTips: [
      "Icelanders are very friendly and speak excellent English",
      "Tipping is not expected but appreciated",
      "Remove shoes when entering homes",
      "Respect nature and follow marked paths",
    ],
    safetyTips: [
      "Weather can change rapidly",
      "Dress in layers",
      "Be cautious around geothermal areas",
      "Check road conditions before driving",
    ],
    packingList: [
      "Warm, waterproof jacket",
      "Thermal layers",
      "Waterproof boots",
      "Warm hat and gloves",
      "Swimwear for hot springs",
      "Camera for Northern Lights",
    ],
    visaInfo: "Schengen area rules apply. Most nationalities can visit visa-free for 90 days within 180 days.",
  },
}

interface PageProps {
  params: {
    slug: string
  }
}

export default function DestinationDetailPage({ params }: PageProps) {
  const destination = destinationsData[params.slug]

  if (!destination) {
    notFound()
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

export async function generateStaticParams() {
  return [
    { slug: "bali" },
    { slug: "kyoto" },
    { slug: "tulum" },
    { slug: "santorini" },
    { slug: "marrakech" },
    { slug: "patagonia" },
    { slug: "zanzibar" },
    { slug: "reykjavik" },
  ]
}
