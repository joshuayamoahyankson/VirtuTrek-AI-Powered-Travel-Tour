import { Card, CardContent } from "@/components/ui/card"
import { Heart, Star, Award, BookOpen, Users, Sparkles, MessageCircle } from "lucide-react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

export default function ThankYouPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <Heart className="h-10 w-10 text-white" />
            </div>
          </div>
          <h1 className="text-5xl font-bold text-white mb-6">Heartfelt Gratitude</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            To our extraordinary instructors who transformed our understanding of travel, tourism, and life itself
          </p>
        </div>

        {/* Both Thank You Cards */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Angela Hughes Card */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              {/* Hero Section with Image */}
              <div className="relative">
                <div className="aspect-[21/9] overflow-hidden">
                  <Image
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Angela%20Hughes-HP8q5hVXgfQbiO4HZe6t6u5ZmCf8OB.png"
                    alt="Angela Hughes - Trips & Ships Luxury Travel"
                    width={800}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-3xl font-bold text-white mb-2">Angela Hughes</h2>
                  <p className="text-lg text-teal-300">Founder, Trips & Ships Luxury Travel</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-white text-sm">Travel Industry Expert</span>
                  </div>
                </div>
              </div>

              {/* Thank You Content */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-full px-4 py-2 mb-4">
                    <Sparkles className="h-4 w-4 text-pink-400" />
                    <span className="text-white font-semibold text-sm">10 Weeks of Excellence</span>
                    <Sparkles className="h-4 w-4 text-pink-400" />
                  </div>
                </div>

                <div className="prose prose-invert max-w-none text-sm">
                  <p className="text-gray-300 leading-relaxed mb-4">Dear Angela,</p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    Your extraordinary dedication as the visionary founder of{" "}
                    <strong className="text-teal-300">Trips & Ships Luxury Travel</strong> has fundamentally shaped our
                    understanding of the travel and tourism industry. Over these transformative 10 weeks, you didn't
                    just teach us about destinations and itineraries; you revealed the soul of hospitality and the
                    profound responsibility we carry as travel professionals.
                  </p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    Your emphasis on <strong className="text-teal-300">"Morals, Manners & Meaning"</strong> has become
                    our guiding principle. You've equipped us with knowledge that extends far beyond textbooks –
                    teaching us about ethics, integrity, and the moral compass that should guide every decision in our
                    careers.
                  </p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    From luxury travel planning to understanding diverse cultural nuances, from business ethics to
                    customer service excellence – your real-world insights have bridged the gap between theory and
                    practice in ways we never imagined possible.
                  </p>

                  <p className="text-lg text-teal-300 font-semibold text-center">
                    Thank you for believing in us and showing us that travel is about transformation, connection, and
                    creating memories that last a lifetime.
                    <br />
                    <span className="text-white">With deepest gratitude, The VirtuTrek Team</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Conni Gull Card */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white shadow-2xl overflow-hidden">
            <CardContent className="p-0">
              {/* Hero Section with Image */}
              <div className="relative">
                <div className="aspect-[21/9] overflow-hidden">
                  <Image
                    src="/images/conni-gull.jpg"
                    alt="Sister Conni Gull - Soft Skills Instructor"
                    width={800}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <h2 className="text-3xl font-bold text-white mb-2">Sister Conni Gull</h2>
                  <p className="text-lg text-teal-300">Soft Skills & Personal Development Instructor</p>
                  <div className="flex items-center space-x-2 mt-2">
                    <div className="flex items-center space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-white text-sm">Transformational Mentor</span>
                  </div>
                </div>
              </div>

              {/* Thank You Content */}
              <div className="p-6">
                <div className="text-center mb-6">
                  <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-green-600/20 rounded-full px-4 py-2 mb-4">
                    <Heart className="h-4 w-4 text-blue-400" />
                    <span className="text-white font-semibold text-sm">Life-Changing Impact</span>
                    <Heart className="h-4 w-4 text-blue-400" />
                  </div>
                </div>

                <div className="prose prose-invert max-w-none text-sm">
                  <p className="text-gray-300 leading-relaxed mb-4">Dear Sister Conni,</p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    Words cannot capture the profound impact you've had on our personal and professional development.
                    Your genuine passion for teaching soft skills has touched each of our hearts in ways that will
                    resonate throughout our entire careers and lives. Your kindness, understanding, and authentic care
                    for each intern created a learning environment where we felt truly valued and heard.
                  </p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    Through your masterful teaching of{" "}
                    <strong className="text-teal-300">
                      Empathy, Initiative, Integrity, Communication, Emotional Intelligence, and Self-Awareness
                    </strong>
                    , you've equipped us with the most essential tools for success – not just in travel and tourism, but
                    in life itself. Your ability to make complex emotional concepts relatable and actionable is truly
                    remarkable.
                  </p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    What makes you extraordinary is not just your expertise, but your{" "}
                    <strong className="text-teal-300">genuine heart</strong>. Your willingness to listen to our
                    contributions, hear our concerns, and adapt your teaching to our needs showed us what true
                    mentorship looks like. The fact that you shared these invaluable lessons freely, with such
                    generosity of spirit, speaks volumes about your character.
                  </p>

                  <p className="text-gray-300 leading-relaxed mb-4">
                    You didn't just teach us about emotional intelligence – you demonstrated it. You didn't just talk
                    about empathy – you lived it. Your lessons on building our "Emotional Bank Account" have
                    fundamentally changed how we approach relationships, both personal and professional.
                  </p>

                  <p className="text-lg text-teal-300 font-semibold text-center">
                    Thank you for seeing the potential in each of us and nurturing it with such care and dedication. We
                    love and appreciate you more than words can express.
                    <br />
                    <span className="text-white">With boundless gratitude and love, All 15 VirtuTrek Interns</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Combined Impact Statistics */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Combined Impact on Our Journey</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-teal-400 mb-2">10+</div>
                <div className="text-gray-300">Weeks of Learning</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-teal-400 mb-2">15</div>
                <div className="text-gray-300">Lives Transformed</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-teal-400 mb-2">∞</div>
                <div className="text-gray-300">Invaluable Lessons</div>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white text-center hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Heart className="h-8 w-8 text-white" />
                </div>
                <div className="text-3xl font-bold text-teal-400 mb-2">100%</div>
                <div className="text-gray-300">Love & Gratitude</div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Key Lessons from Both Instructors */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Lessons That Will Guide Us Forever</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-teal-300 mb-6 text-center">From Angela Hughes</h3>
              <div className="space-y-4">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <Award className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Professional Excellence</h4>
                        <p className="text-gray-300 text-sm">
                          Luxury service standards, ethical business practices, and the importance of continuous
                          learning in the travel industry.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <Sparkles className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Cultural Sensitivity</h4>
                        <p className="text-gray-300 text-sm">
                          Understanding and respecting different cultures, making us better global citizens and travel
                          professionals.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold text-teal-300 mb-6 text-center">From Sister Conni Gull</h3>
              <div className="space-y-4">
                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <Heart className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Emotional Intelligence</h4>
                        <p className="text-gray-300 text-sm">
                          Self-awareness, empathy, and building meaningful relationships through genuine understanding
                          and communication.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 shadow-xl">
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold mb-2">Authentic Communication</h4>
                        <p className="text-gray-300 text-sm">
                          The power of genuine listening, initiative-taking, and maintaining integrity in all our
                          interactions.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>

        {/* Final Message */}
        <div className="text-center bg-gradient-to-r from-pink-600/20 to-purple-600/20 rounded-2xl p-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-400 to-purple-400 rounded-full flex items-center justify-center shadow-2xl">
                <Heart className="h-8 w-8 text-white" />
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-6">Forever in Our Hearts</h2>
            <p className="text-xl text-gray-300 mb-8">
              Sister Angela and Sister Conni, you didn't just teach us about travel and soft skills—you showed us how to
              turn passion into purpose, knowledge into wisdom, and dreams into reality. Your combined legacy lives on
              in every trip we plan, every client we serve, every relationship we build, and every life we touch through
              our work and personal interactions.
            </p>
            <div className="text-2xl text-teal-300 font-bold">
              Thank you for being our guiding stars! ⭐⭐
              <br />
              <span className="text-lg text-white">With endless love and gratitude from all 15 interns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
