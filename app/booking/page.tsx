import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, Globe, Gift, CreditCard, Smartphone, MessageCircle } from 'lucide-react'
import { Navigation } from "@/components/navigation"
import Link from "next/link"

export default function BookingPage() {
  const tourTypes = [
    {
      type: "Live Guided Tour",
      duration: "60 minutes",
      price: "$15/person",
      groupSize: "Up to 50",
      experience: "Interactive",
      description: "Join our expert guides for an immersive live virtual experience with real-time Q&A",
      features: ["Live expert guide", "Interactive Q&A", "Real-time chat", "Group experience"],
    },
    {
      type: "Self-Guided Tour",
      duration: "Unlimited",
      price: "$10/person",
      groupSize: "Individual",
      experience: "Explore at your pace",
      description: "Discover destinations on your own schedule with our comprehensive virtual platform",
      features: ["24/7 access", "Self-paced exploration", "Downloadable content", "Replay anytime"],
    },
    {
      type: "Private Group Tour",
      duration: "90 minutes",
      price: "$150/group",
      groupSize: "Up to 10",
      experience: "Custom itinerary",
      description: "Personalized experience tailored to your group's interests and preferences",
      features: ["Dedicated guide", "Custom itinerary", "Private experience", "Extended duration"],
    },
    {
      type: "Educational Package",
      duration: "45 minutes",
      price: "$5/student",
      groupSize: "Schools only",
      experience: "Curriculum-aligned",
      description: "Specially designed educational content aligned with school curricula",
      features: ["Educational materials", "Teacher resources", "Curriculum alignment", "Student certificates"],
    },
  ]

  const languages = ["English", "Spanish", "French", "German", "Italian", "Portuguese", "Mandarin", "Japanese"]
  const themes = [
    /**
     * BookingPage Component
     * Renders the booking page for VirtuTrek AI-Powered Travel Solutions.
     * Displays booking options, availability, included features, customization, payment, and call to action.
     * @returns {JSX.Element} The booking page UI
     */
    "Architectural Marvels",
    "Cultural Heritage",
      /**
       * List of available tour types for booking.
       * Each tour type contains details such as duration, price, group size, experience, description, and features.
       */
    "Natural Wonders",
    "Historical Journeys",
    "Local Traditions",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Calendar className="h-12 w-12 text-teal-400 mr-4" />
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">Book Your Virtual Experience</h1>
              <p className="text-xl text-gray-300">with VirtuTrek AI-Powered Travel Solutions</p>
            </div>
          </div>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-semibold text-white mb-4 flex items-center justify-center">
              <span className="mr-2">✨</span>
              Step Into the Story—From Anywhere in the World
            </h2>
            <p className="text-lg text-gray-300">
              Whether you're planning a classroom adventure, a family exploration, or a solo escape into history, our
              virtual tours are designed to transport you. Booking is simple, flexible, and tailored to your needs.
            </p>
          </div>
        </div>

        {/* Booking Options */}
        <section className="mb-12">
          <div className="flex items-center mb-8">
            <span className="text-2xl mr-3">📌</span>
            <h2 className="text-3xl font-bold text-white">Booking Options</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      /**
       * Supported languages for virtual tours.
       */
            {tourTypes.map((tour, index) => (
      /**
       * Available themes for customizing the tour experience.
       */
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105"
              >
                <CardHeader>
                  <CardTitle className="text-lg font-bold text-teal-300">{tour.type}</CardTitle>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <Clock className="h-4 w-4 mr-2 text-gray-400" />
                      {tour.duration}
                    </div>
                    <div className="flex items-center text-sm">
                      <Users className="h-4 w-4 mr-2 text-gray-400" />
                      {tour.groupSize}
                    </div>
                    <Badge className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
                      {tour.price}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4">{tour.description}</p>
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-teal-300 mb-2">Includes:</p>
                    {tour.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-xs text-gray-300">
                        <span className="text-teal-400 mr-2">•</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Availability */}
        <section className="mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <span className="mr-3">🕒</span>
                Availability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Daily Tours</h3>
                  <p className="text-gray-300 text-sm">Available every day, including weekends</p>
                </div>
                <div className="text-center">
                  <Globe className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Multiple Time Zones</h3>
                  <p className="text-gray-300 text-sm">Time slots available across different time zones</p>
                </div>
                <div className="text-center">
                  <Clock className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Instant Confirmation</h3>
                  <p className="text-gray-300 text-sm">Immediate booking confirmation upon payment</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* What's Included */}
        <section className="mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <span className="mr-3">🎁</span>
                What's Included
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <Gift className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Full Access</h3>
                  <p className="text-gray-300 text-sm">Complete virtual environment experience</p>
                </div>
                <div className="text-center">
                  <Calendar className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Resources</h3>
                  <p className="text-gray-300 text-sm">Downloadable maps, guides, and trivia</p>
                </div>
                <div className="text-center">
                  <MessageCircle className="h-8 w-8 text-teal-400 mx-auto mb-2" />
                  <h3 className="font-semibold mb-2">Live Q&A</h3>
                  <p className="text-gray-300 text-sm">Interactive sessions with expert guides</p>
                </div>
                <div className="text-center">
                  <Badge className="h-8 w-8 text-teal-400 mx-auto mb-2 rounded-full flex items-center justify-center">
                    ✓
                  </Badge>
                  <h3 className="font-semibold mb-2">Certificate</h3>
                  <p className="text-gray-300 text-sm">Optional participation certificate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Customize Experience */}
        <section className="mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <span className="mr-3">🛠️</span>
                Customize Your Experience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid lg:grid-cols-3 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-teal-300">Language Options</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {languages.map((lang, index) => (
                      <Badge key={index} variant="outline" className="border-white/20 text-white text-xs">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-teal-300">Themes</h3>
                  <div className="space-y-2">
                    {themes.map((theme, index) => (
                      <div key={index} className="flex items-center text-sm text-gray-300">
                        <span className="text-teal-400 mr-2">•</span>
                        {theme}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-teal-300">Accessibility</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Closed captions available
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Screen reader support
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Audio descriptions
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Custom accessibility on request
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Payment & Cancellation */}
        <section className="mb-12">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white">
            <CardHeader>
              <CardTitle className="flex items-center text-2xl">
                <span className="mr-3">💳</span>
                Payment & Cancellation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold mb-4 text-teal-300">Payment Options</h3>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <CreditCard className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-300">Credit & Debit Cards</span>
                    </div>
                    <div className="flex items-center">
                      <Smartphone className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-300">PayPal</span>
                    </div>
                    <div className="flex items-center">
                      <Smartphone className="h-5 w-5 text-gray-400 mr-3" />
                      <span className="text-gray-300">Mobile Wallet</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold mb-4 text-teal-300">Policies</h3>
                  <div className="space-y-2">
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Free cancellation up to 24 hours before tour
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Group discounts available for 10+ participants
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Loyalty rewards for repeat customers
                    </div>
                    <div className="flex items-center text-sm text-gray-300">
                      <span className="text-teal-400 mr-2">•</span>
                      Secure payment processing
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-teal-600/20 to-cyan-600/20 backdrop-blur-md border-teal-400/30 text-white">
            <CardContent className="p-8">
              <h2 className="text-3xl font-bold mb-4 flex items-center justify-center">
                <span className="mr-3">🚀</span>
                Ready to Explore?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Click below to book your tour and begin your journey through time and space!
              </p>
              <Link href="https://wa.me/233549551404" target="_blank" rel="noopener noreferrer">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-8 py-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Book Now → WhatsApp +233549551404
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
