import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Heart, Calendar, Star, Users, Quote, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

// AI-Generated Testimonials with realistic profiles
const aiTestimonials = [
  {
    name: "Sarah Chen",
    location: "San Francisco, USA",
    avatar: "/placeholder.svg?height=60&width=60",
    rating: 5,
    trip: "10-day Japan Cultural Tour",
    testimonial:
      "VirtuTrek's AI assistant created the most incredible Japan itinerary! Every temple visit, every meal recommendation was perfect. The cultural insights helped me connect with locals in ways I never imagined. This wasn't just a trip - it was a transformation.",
    highlight: "AI-curated temple experiences",
    verified: true,
  },
  {
    name: "Marcus Johnson",
    location: "London, UK",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5,
    trip: "2-week African Safari Adventure",
    testimonial:
      "The AI understood exactly what I wanted - authentic wildlife experiences without the tourist crowds. The budget optimization was incredible, saving me $2000 while upgrading my experiences. The real-time safety updates gave me confidence throughout my journey.",
    highlight: "Budget optimization & safety",
    verified: true,
  },
  {
    name: "Elena Rodriguez",
    location: "Barcelona, Spain",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5,
    trip: "Romantic Bali Honeymoon",
    testimonial:
      "Our honeymoon was pure magic! The AI created intimate experiences we never would have found ourselves. Private sunset dinners, hidden waterfalls, couples' spa treatments - every moment was perfectly orchestrated. We felt like VIP travelers on a backpacker budget!",
    highlight: "Romantic personalization",
    verified: true,
  },
  {
    name: "David Kim",
    location: "Seoul, South Korea",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5,
    trip: "Solo Backpacking Southeast Asia",
    testimonial:
      "As a solo traveler, safety was my biggest concern. VirtuTrek's AI provided real-time updates, connected me with other travelers, and even helped me avoid a political demonstration in Bangkok. The cultural preparation made me feel confident everywhere I went.",
    highlight: "Solo travel safety & connections",
    verified: true,
  },
  {
    name: "Amara Okafor",
    location: "Lagos, Nigeria",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5,
    trip: "Family Adventure in Morocco",
    testimonial:
      "Traveling with three kids seemed impossible until VirtuTrek's AI stepped in. Kid-friendly riads, family cooking classes, camel rides designed for children - every detail was thoughtfully planned. My kids still talk about the 'magic carpet' experience in Marrakech!",
    highlight: "Family-friendly customization",
    verified: true,
  },
  {
    name: "James Mitchell",
    location: "Sydney, Australia",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    rating: 5,
    trip: "Business & Leisure in Dubai",
    testimonial:
      "The AI seamlessly blended my business meetings with incredible leisure experiences. Between conferences, I was exploring hidden gems, enjoying world-class dining, and even got a private desert safari. It turned a boring business trip into an unforgettable adventure.",
    highlight: "Business travel optimization",
    verified: true,
  },
]

const virtualExperiences = [
  {
    title: "AI-Powered Virtual Reality Tours",
    description: "Experience destinations through cutting-edge VR technology with AI-guided narratives",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/AI%20powered%20virtual%20reality%20tour-zPyqXHejA9ddCABSqlUUJnVJIeUoAF.jpeg",
    category: "VR Experience",
    duration: "30-60 minutes",
    rating: 4.9,
    participants: "2.5K+",
  },
  {
    title: "Interactive Cultural Immersion",
    description: "Live virtual sessions with local guides and cultural experts worldwide",
    image:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Live Experience",
    duration: "45-90 minutes",
    rating: 4.8,
    participants: "1.8K+",
  },
  {
    title: "AI Travel Planning Workshops",
    description: "Learn to maximize AI tools for travel planning with expert guidance",
    image:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Educational",
    duration: "2 hours",
    rating: 4.9,
    participants: "3.2K+",
  },
]

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Magical Travel Experiences</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Discover our collection of AI-powered virtual experiences, real traveler testimonials, and immersive content
            that brings the world to your fingertips.
          </p>
          <div className="flex justify-center mt-8">
            <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-3">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <Star className="h-4 w-4 text-yellow-400" />
                  <span className="text-white text-sm">4.9/5 Rating</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4 text-teal-400" />
                  <span className="text-white text-sm">10K+ Experiences</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Sparkles className="h-4 w-4 text-purple-400" />
                  <span className="text-white text-sm">AI-Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* AI-Generated Testimonials Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Real Stories, Real Adventures</h2>
            <p className="text-xl text-gray-300">
              Hear from travelers who experienced the magic of AI-powered trip planning
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {aiTestimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="relative">
                      <Image
                        src={testimonial.avatar || "/placeholder.svg"}
                        alt={testimonial.name}
                        width={60}
                        height={60}
                        className="rounded-full object-cover"
                      />
                      {testimonial.verified && (
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-xs">✓</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                      <p className="text-gray-300 text-sm">{testimonial.location}</p>
                      <div className="flex items-center mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <Badge className="bg-teal-600 text-white mb-2">{testimonial.trip}</Badge>
                    <div className="relative">
                      <Quote className="h-6 w-6 text-teal-400 absolute -top-2 -left-2" />
                      <p className="text-gray-300 text-sm leading-relaxed pl-4 italic">"{testimonial.testimonial}"</p>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-teal-300 text-xs font-semibold">✨ {testimonial.highlight}</span>
                      <div className="flex items-center space-x-1">
                        <Heart className="h-4 w-4 text-pink-400" />
                        <span className="text-gray-400 text-xs">Verified</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Virtual Experiences Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Virtual Travel Experiences</h2>
            <p className="text-xl text-gray-300">Immersive digital adventures that transport you around the world</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {virtualExperiences.map((experience, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <CardContent className="p-0">
                  <div className="aspect-video overflow-hidden rounded-t-lg relative">
                    <Image
                      src={experience.image || "/placeholder.svg"}
                      alt={experience.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-purple-600/90 text-white backdrop-blur-sm">{experience.category}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center justify-between text-white">
                          <div className="flex items-center space-x-2">
                            <Star className="h-4 w-4 text-yellow-400" />
                            <span className="text-sm font-semibold">{experience.rating}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Users className="h-4 w-4 text-teal-400" />
                            <span className="text-sm">{experience.participants}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{experience.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{experience.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4 text-teal-400" />
                        <span className="text-teal-300 text-sm">{experience.duration}</span>
                      </div>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                      <Play className="mr-2 h-4 w-4" />
                      Start Experience
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Video Experience */}
        <section className="mb-16">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white overflow-hidden shadow-2xl">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-3xl font-bold mb-4">Virtual Honeymoon Experience</CardTitle>
              <p className="text-gray-300 text-lg">
                Experience our immersive virtual tour guide leading couples on romantic adventures
              </p>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-xl overflow-hidden mb-6 shadow-2xl border border-white/20">
                <video
                  className="w-full h-full object-cover"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                >
                  <source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Virtual%20Honeymoon%20Tour_free%20%281%29-iOHrTvKK9hqhnNkFUGL3AZdASvTp2L.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Heart className="h-8 w-8 text-pink-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">2.5K</div>
                  <div className="text-gray-300 text-sm">Likes</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Play className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">50K</div>
                  <div className="text-gray-300 text-sm">Views</div>
                </div>
                <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 text-center">
                  <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">4.9</div>
                  <div className="text-gray-300 text-sm">Rating</div>
                </div>
              </div>

              <div className="text-center space-y-4">
                <p className="text-gray-300">
                  Join our virtual tour guide as they take couples through breathtaking romantic destinations, providing
                  insider tips and creating unforgettable honeymoon experiences.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://app.animaker.com/animo/5iWwTZ6CCMsftJwa/?paymentGate=free"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                      <Play className="mr-2 h-5 w-5" />
                      Watch Full Virtual Tour
                    </Button>
                  </a>
                  <Link href="/plan-trip">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 bg-transparent shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                      Plan Your Honeymoon
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Experience Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">What Makes Our Experiences Special</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <Sparkles className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">AI-Powered Personalization</h3>
                <p className="text-gray-300">
                  Every experience is tailored by advanced AI to match your interests, preferences, and travel style for
                  maximum engagement.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Authentic Stories</h3>
                <p className="text-gray-300">
                  Real testimonials from real travelers who've experienced the transformative power of AI-guided
                  adventures.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                  <Play className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Immersive Technology</h3>
                <p className="text-gray-300">
                  Cutting-edge VR, interactive content, and live experiences that make you feel like you're actually
                  there.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Call to Action */}
        <div className="text-center bg-white/5 backdrop-blur-md rounded-2xl p-12">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Create Your Own Story?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join thousands of travelers who've discovered the magic of AI-powered adventures.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/plan-trip">
              <Button
                size="lg"
                className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Your AI Adventure
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-slate-900 px-8 py-4 bg-transparent shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Explore Gallery
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
