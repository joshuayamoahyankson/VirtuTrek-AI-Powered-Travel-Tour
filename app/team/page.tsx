import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Linkedin, MapPin, Star, Play } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const interns = [
  {
    name: "Enoch Oduro",
    linkedin: "https://www.linkedin.com/in/enoch-oduro/",
    role: "Travel Specialist",
    bio: "Passionate about sustainable tourism and cultural experiences.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Enoch%20Oduro.jpg-xBbT1oO0tG5zvt5wIS7ejQNBPGAKb7.jpeg",
    location: "Ghana",
    rating: 4.9,
  },
  {
    name: "Monday Abiola",
    linkedin: "https://www.linkedin.com/in/monday-abiola-a8b98559/",
    role: "Destination Expert",
    bio: "Specializes in African travel destinations and adventure tourism.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Monday%20Abiola.jpg-hCOyJi4dPIfG03qAxPVkinR3Xjig5b.jpeg",
    location: "Nigeria",
    rating: 4.8,
  },
  {
    name: "Michelle Chisambo",
    linkedin: "https://www.linkedin.com/in/michellechisambo/",
    role: "Digital Marketing",
    bio: "Creates engaging travel content and social media strategies.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Michelle%20Chisambo.jpg-U86BWIn64NLEDpa5EcoEtFVkDoxTwQ.jpeg",
    location: "Malawi",
    rating: 4.7,
  },
  {
    name: "Odion Ogbewe",
    linkedin: "https://www.linkedin.com/in/odion-ogbewe-15198629b/",
    role: "Travel Consultant",
    bio: "Expert in luxury travel planning and customer experience.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Odion%20Ogbewe.jpg-OmpPPhUTcKW84jeIjLwm0osWBiQF32.jpeg",
    location: "Nigeria",
    rating: 4.9,
  },
  {
    name: "Yurii Medvediev",
    linkedin: "https://www.linkedin.com/in/yurii-medvediev-162664208/",
    role: "Tech Specialist",
    bio: "Develops innovative travel technology solutions.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Yurri%20Medvediev.jpg-zhLEHADestuWjNIN8ZdY89EcT06Zc2.jpeg",
    location: "Ukraine",
    rating: 4.8,
  },
  {
    name: "Leticia Darko",
    linkedin: "https://www.linkedin.com/in/leticia-darko-a1518797/",
    role: "Cultural Guide",
    bio: "Specializes in cultural immersion and authentic experiences.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Leticia%20Darko.jpg-R9SdhlZe1bcbVQHTqrJwtdI6Ex3r36.jpeg",
    location: "Ghana",
    rating: 4.9,
  },
  {
    name: "Onyemelonu Ephraim Ugonna",
    linkedin: "https://www.linkedin.com/in/onyemelonu-ephraim-ugonna-6a440619a/",
    role: "Adventure Planner",
    bio: "Expert in outdoor adventures and extreme sports travel.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Ephraim%20Ugonna.jpg-zZoOrNHaZKqHFYt8P4jqgkEI9nLpJ9.jpeg",
    location: "Nigeria",
    rating: 4.8,
  },
  {
    name: "Peace Egharevba",
    linkedin: "https://www.linkedin.com/in/peace-egharevba/",
    role: "Wellness Travel",
    bio: "Focuses on wellness retreats and mindful travel experiences.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Peace%20Egharevba.jpg-kesI8j5fKYPPx297LYsohKmKmpJvdZ.jpeg",
    location: "Nigeria",
    rating: 4.7,
  },
  {
    name: "Stephen Clinton Fiagbor",
    linkedin: "https://www.linkedin.com/in/stephenclintonfiagbor/",
    role: "Business Travel",
    bio: "Specializes in corporate travel and business trip planning.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Stephen%20Clinton.jpg-AQynJk98vQbolX0iImmBB3vsoIikoY.jpeg",
    location: "Ghana",
    rating: 4.8,
  },
  {
    name: "Nakato Peninah Babeeyo",
    linkedin: "https://www.linkedin.com/in/nakato-peninah-babeeyo-5a81b3184/",
    role: "Family Travel",
    bio: "Expert in family-friendly destinations and group travel.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Peninah%20Nakato%20Babeeyo.jpg-q1yEum6EtkwI45WAJHAP7Boy8AqnCo.jpeg",
    location: "Uganda",
    rating: 4.9,
  },
  {
    name: "Emmanuel Aniemu",
    linkedin: "https://www.linkedin.com/in/emmanuelmani72/",
    role: "Budget Travel",
    bio: "Helps travelers explore the world on any budget.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Emmanuel%20Mani.jpg-P66D5kcvzGilS79IeuVZCidBmbcMmZ.jpeg",
    location: "Nigeria",
    rating: 4.7,
  },
  {
    name: "Esther Kisekka",
    linkedin: "https://www.linkedin.com/in/esther-kisekka-b033b1215/",
    role: "Solo Travel",
    bio: "Empowers solo travelers with safety tips and destination guides.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Esther%20Kiseka.jpg-lr4Rc4dPAU7dxOe8Jn68yrqD3KutxG.jpeg",
    location: "Uganda",
    rating: 4.8,
  },
  {
    name: "Thembeka Audrey Madise",
    linkedin: "https://www.linkedin.com/in/thembeka-audrey-madise-27275b313/",
    role: "Eco Tourism",
    bio: "Promotes sustainable and environmentally conscious travel.",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Thembeka%20Audrey.jpg-BjWR1aecQUMSH998LXelfH7RVwKW1D.jpeg",
    location: "South Africa",
    rating: 4.9,
  },
  {
    name: "Travel Intern",
    linkedin: "#",
    role: "Travel Specialist",
    bio: "Dedicated to creating memorable travel experiences with innovative digital solutions.",
    image: "/placeholder.svg?height=96&width=96",
    location: "Global",
    rating: 4.6,
    hasVideo: true,
  },
]

const teachingAssistant = {
  name: "Joshua Yankson",
  linkedin: "https://www.linkedin.com/in/joshua-yankson/",
  role: "Teaching Assistant & Senior Travel Advisor",
  bio: "Leads our team with extensive experience in travel industry education and customer service excellence.",
  image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Joshua%20Yankson-kNeGU0mRxgVEzzZSaUlUkyVqkFQIjO.jpeg",
  location: "Ghana",
  rating: 5.0,
}

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Meet Our Team</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our passionate team of travel experts is dedicated to creating unforgettable experiences and helping you
            discover the world through personalized, AI-powered travel solutions.
          </p>
          <div className="flex justify-center mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 text-yellow-400" />
                <span className="text-white font-semibold">4.8/5 Average Team Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Teaching Assistant */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Leadership</h2>
          <div className="max-w-md mx-auto">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="relative mb-4">
                  <div className="w-32 h-32 rounded-full mx-auto overflow-hidden border-4 border-gradient-to-r from-teal-400 to-cyan-400 shadow-2xl">
                    <Image
                      src={teachingAssistant.image || "/placeholder.svg"}
                      alt={teachingAssistant.name}
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full px-3 py-1 flex items-center space-x-1">
                      <Star className="h-3 w-3 text-white" />
                      <span className="text-white text-xs font-bold">{teachingAssistant.rating}</span>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{teachingAssistant.name}</h3>
                <Badge className="bg-teal-600 text-white mb-2">{teachingAssistant.role}</Badge>
                <div className="flex items-center justify-center space-x-1 mb-3">
                  <MapPin className="h-4 w-4 text-teal-400" />
                  <span className="text-teal-300 text-sm">{teachingAssistant.location}</span>
                </div>
                <p className="text-gray-300 text-sm mb-4">{teachingAssistant.bio}</p>
                <a href={teachingAssistant.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect on LinkedIn
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Interns */}
        <div>
          <h2 className="text-3xl font-bold text-white text-center mb-8">Travel Specialists</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {interns.map((intern, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <CardContent className="p-6 text-center">
                  <div className="relative mb-4">
                    {intern.hasVideo ? (
                      <div className="w-24 h-24 rounded-full mx-auto overflow-hidden border-3 border-teal-400 shadow-lg">
                        <div className="w-full h-full bg-gradient-to-br from-teal-600 to-blue-600 flex items-center justify-center relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-teal-600/80 to-blue-600/80 animate-pulse"></div>
                          <div className="relative z-10 text-center">
                            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mb-1 mx-auto">
                              <Play className="h-4 w-4 text-white" />
                            </div>
                            <div className="text-xs text-white font-semibold">Travel Pro</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="w-24 h-24 rounded-full mx-auto overflow-hidden border-3 border-teal-400 shadow-lg">
                        <Image
                          src={intern.image || "/placeholder.svg"}
                          alt={intern.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2">
                      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full px-2 py-1 flex items-center space-x-1">
                        <Star className="h-3 w-3 text-white" />
                        <span className="text-white text-xs font-bold">{intern.rating}</span>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{intern.name}</h3>
                  <Badge className="bg-teal-600 text-white mb-2 text-xs">{intern.role}</Badge>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <MapPin className="h-3 w-3 text-teal-400" />
                    <span className="text-teal-300 text-xs">{intern.location}</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-3">{intern.bio}</p>
                  <a href={intern.linkedin} target="_blank" rel="noopener noreferrer" className="inline-block">
                    <Button
                      size="sm"
                      className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Linkedin className="mr-2 h-3 w-3" />
                      LinkedIn
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Stats */}
        <div className="mt-16 bg-white/5 backdrop-blur-md rounded-2xl p-8">
          <h2 className="text-3xl font-bold text-white text-center mb-8">Team Excellence</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <div className="text-3xl font-bold text-teal-400 mb-2">15</div>
              <div className="text-gray-300">Travel Experts</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-teal-400 mb-2">50+</div>
              <div className="text-gray-300">Countries Visited</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-teal-400 mb-2">4.8★</div>
              <div className="text-gray-300">Average Rating</div>
            </div>
            <div className="text-white">
              <div className="text-3xl font-bold text-teal-400 mb-2">24/7</div>
              <div className="text-gray-300">Support Available</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Work with Our Team?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Let our expert travel specialists help you plan your next adventure.
          </p>
          <Link href="/plan-trip">
            <Button
              size="lg"
              className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
            >
              Start Planning Your Trip
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
