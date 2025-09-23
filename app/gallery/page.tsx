"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Eye, Heart, Star } from "lucide-react"
import Image from "next/image"
import { Navigation } from "@/components/navigation"

const canvaDesigns = [
  {
    title: "AI-Generated Travel Destination Guide",
    description:
      "Comprehensive travel guide featuring top global destinations with AI-curated recommendations, local insights, and cultural highlights for modern travelers.",
    link: "https://www.canva.com/design/DAGtjjAawl4/kEsixFhrNw6xKuT75yEVbA/view?utm_content=DAGtjjAawl4&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h7d5e0c7ee6",
    category: "AI Design",
    thumbnail:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["AI-curated destinations", "Cultural insights", "Budget recommendations", "Local experiences"],
  },
  {
    title: "AI-Powered Tourism Promotion",
    description:
      "Intelligent tourism marketing materials generated using advanced AI algorithms to showcase destinations with personalized appeal and data-driven insights.",
    link: "https://www.canva.com/design/DAGtjrL9p6U/iUn7sPnxXCqOZCKi1Jq5Qg/view?utm_content=DAGtjrL9p6U&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h188358a17b",
    category: "AI Marketing",
    thumbnail:
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["Personalized marketing", "Data-driven insights", "Multi-language support", "Cultural adaptation"],
  },
  {
    title: "Smart Travel Itinerary Template",
    description:
      "AI-enhanced itinerary planning template that adapts to traveler preferences, budget constraints, and seasonal factors for optimal trip planning.",
    link: "https://www.canva.com/design/DAGtjbs6sCY/Tc817DPGpmgIULrXSJ3RPA/view?utm_content=DAGtjbs6sCY&utm_campaign=designshare&utm_medium=link2&utm_source=uniquelinks&utlId=h63db63b8f1",
    category: "AI Template",
    thumbnail:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["Dynamic scheduling", "Budget optimization", "Weather integration", "Local event alerts"],
  },
]

const africanTravelDesigns = [
  {
    title: "African Culinary Journey",
    description: "Explore the rich flavors and traditional dishes across Africa",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Cuisine",
    rating: 4.9,
    likes: 1250,
  },
  {
    title: "Cultural Heritage Experience",
    description: "Immerse yourself in Africa's diverse cultural traditions",
    image:
      "https://images.unsplash.com/photo-1523805009345-7448845a9e53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Culture",
    rating: 4.8,
    likes: 980,
  },
  {
    title: "Safari Adventure Guide",
    description: "Wildlife encounters and breathtaking safari experiences",
    image:
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Wildlife",
    rating: 4.9,
    likes: 1450,
  },
  {
    title: "Majestic African Landscapes",
    description: "Stunning natural wonders and scenic beauty across the continent",
    image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Nature",
    rating: 4.7,
    likes: 1100,
  },
  {
    title: "Vibrant Local Markets",
    description: "Experience the energy and colors of African marketplaces",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/vibrant-local-market-IozaRQNaAqwu9kAUvAbtqKpbDw2D6B.jpeg",
    category: "Markets",
    rating: 4.6,
    likes: 850,
  },
  {
    title: "Pristine Coastal Paradise",
    description: "Discover Africa's hidden beaches and coastal treasures",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    category: "Beaches",
    rating: 4.8,
    likes: 1320,
  },
]

const researchDocuments = [
  {
    title: "Global Travel Trends Analysis 2024-2025",
    description:
      "Comprehensive research on emerging travel patterns, post-pandemic recovery, and future tourism forecasts based on data from UNWTO and industry reports.",
    link: "https://www.unwto.org/news/unwto-world-tourism-barometer-and-statistical-annex-january-2024",
    category: "Research",
    author: "VirtuTrek Research Team",
    thumbnail:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    source: "United Nations World Tourism Organization (UNWTO)",
    keyFindings: [
      "Digital nomadism up 50%",
      "Sustainable travel priority",
      "AI adoption in travel planning",
      "Regional tourism recovery patterns",
    ],
  },
  {
    title: "Sustainable Tourism Impact Study",
    description:
      "In-depth analysis of sustainable tourism practices and their economic, environmental, and social impacts on destinations worldwide.",
    link: "https://www.unep.org/resources/report/making-tourism-more-sustainable-guide-policy-makers",
    category: "Sustainability",
    author: "Environmental Research Division",
    thumbnail:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    source: "United Nations Environment Programme (UNEP)",
    keyFindings: [
      "Carbon footprint reduction strategies",
      "Community-based tourism benefits",
      "Biodiversity conservation through tourism",
      "Economic sustainability models",
    ],
  },
  {
    title: "AI in Travel Industry: Market Analysis",
    description:
      "Comprehensive study on artificial intelligence applications in travel and tourism, including chatbots, personalization, and predictive analytics.",
    link: "https://www.statista.com/outlook/tmo/travel-tourism/worldwide",
    category: "Technology",
    author: "Tech Innovation Lab",
    thumbnail:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
    source: "Statista Travel & Tourism Market Outlook",
    keyFindings: [
      "AI adoption rates by sector",
      "ROI of AI implementations",
      "Customer satisfaction improvements",
      "Future AI applications roadmap",
    ],
  },
]

export default function GalleryPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-6">Creative Gallery</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore our collection of AI-generated travel designs, comprehensive research documents, and creative work
            showcasing the beauty of global destinations and innovative travel solutions.
          </p>
        </div>

        {/* African Travel Designs Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">African Travel Experiences</h2>
            <p className="text-xl text-gray-300">Stunning curated designs showcasing Africa's beauty and diversity</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {africanTravelDesigns.map((design, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl overflow-hidden"
              >
                <div className="relative">
                  <div
                    className="aspect-video overflow-hidden cursor-pointer"
                    onClick={() => window.open(design.image, "_blank")}
                  >
                    <Image
                      src={design.image || "/placeholder.svg"}
                      alt={design.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-teal-600/90 text-white backdrop-blur-sm">{design.category}</Badge>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center justify-between text-white">
                        <div className="flex items-center space-x-2">
                          <Star className="h-4 w-4 text-yellow-400" />
                          <span className="text-sm font-semibold">{design.rating}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Heart className="h-4 w-4 text-pink-400" />
                          <span className="text-sm">{design.likes}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{design.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{design.description}</p>
                  <Button
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                    onClick={() => window.open(design.image, "_blank")}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    View Full Image
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* AI-Generated Designs Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">AI-Generated Design Showcase</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {canvaDesigns.map((design, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <CardHeader className="pb-4">
                  <div className="aspect-video bg-gradient-to-br from-teal-600 to-blue-600 rounded-lg mb-4 overflow-hidden">
                    <Image
                      src={design.thumbnail || "/placeholder.svg"}
                      alt={design.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{design.title}</CardTitle>
                    <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">{design.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-4">{design.description}</p>
                  <div className="mb-4">
                    <h4 className="text-white font-semibold text-sm mb-2">AI Features:</h4>
                    <div className="flex flex-wrap gap-1">
                      {design.features.map((feature, idx) => (
                        <Badge key={idx} variant="outline" className="border-teal-400 text-teal-300 text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <a href={design.link} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                    <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View AI Design
                    </Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Research & Documents Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Research & Industry Analysis</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchDocuments.map((doc, index) => (
              <Card
                key={index}
                className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/15 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <CardHeader className="pb-4">
                  <div className="aspect-[3/4] bg-gradient-to-br from-gray-600 to-gray-800 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                    <Image
                      src={doc.thumbnail || "/placeholder.svg"}
                      alt={doc.title}
                      width={150}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{doc.title}</CardTitle>
                    <Badge className="bg-blue-600 text-white">{doc.category}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-300 text-sm mb-2">{doc.description}</p>
                  <p className="text-teal-300 text-xs mb-2">By {doc.author}</p>
                  <p className="text-gray-400 text-xs mb-4">Source: {doc.source}</p>

                  <div className="mb-4">
                    <h4 className="text-white font-semibold text-sm mb-2">Key Findings:</h4>
                    <div className="space-y-1">
                      {doc.keyFindings.map((finding, idx) => (
                        <div key={idx} className="text-gray-300 text-xs flex items-start">
                          <span className="text-teal-400 mr-1">•</span>
                          {finding}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <a href={doc.link} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button
                        size="sm"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <Eye className="mr-2 h-3 w-3" />
                        View Research
                      </Button>
                    </a>
                    <a href={doc.link} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full border-white text-white hover:bg-white hover:text-slate-900 bg-transparent shadow-lg hover:shadow-xl transition-all duration-300"
                      >
                        <ExternalLink className="mr-2 h-3 w-3" />
                        Source
                      </Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
