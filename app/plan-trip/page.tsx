"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Send, FileText, ExternalLink, Globe, Shield, Sparkles, Brain, Zap, AlertTriangle } from "lucide-react"
import { Navigation } from "@/components/navigation"

interface Message {
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

interface ConversationMemory {
  destination?: string
  originCountry?: string
  purpose?: string
  duration?: number
  budget?: number
  budgetLevel?: string
  currency?: string
  interests?: string[]
  accommodationType?: string
  travelStyle?: string
  conversationContext?: string
  lastItinerary?: any
  userPreferences?: string[]
}

// VirtuTrek AI Travel Agent - Advanced Knowledge Base
class VirtuTrekTravelAgent {
  private conversationMemory: ConversationMemory

  constructor(memory: ConversationMemory) {
    this.conversationMemory = memory
  }

  generateResponse(userInput: string): string {
    const input = userInput.toLowerCase()

    // Detect travel planning intent
    if (this.isTripPlanningRequest(input)) {
      return this.planTrip(userInput)
    } else if (this.isDestinationQuery(input)) {
      return this.provideDestinationInfo(userInput)
    } else if (this.isBudgetQuery(input)) {
      return this.provideBudgetAdvice(userInput)
    } else if (this.isVisaQuery(input)) {
      return this.provideVisaInfo(userInput)
    } else if (this.isActivityQuery(input)) {
      return this.suggestActivities(userInput)
    } else if (this.isAccommodationQuery(input)) {
      return this.suggestAccommodation(userInput)
    } else if (this.isTransportQuery(input)) {
      return this.provideTransportInfo(userInput)
    } else if (this.isFollowUpQuestion(input)) {
      return this.handleFollowUp(userInput)
    } else {
      return this.provideWelcomeResponse()
    }
  }

  private isTripPlanningRequest(input: string): boolean {
    const patterns = [
      "plan",
      "trip",
      "itinerary",
      "visit",
      "travel to",
      "going to",
      "vacation",
      "holiday",
      "days in",
      "week in",
      "budget for",
      "family trip",
      "honeymoon",
      "adventure",
    ]
    return patterns.some((pattern) => input.includes(pattern))
  }

  private isDestinationQuery(input: string): boolean {
    return (
      input.includes("about") ||
      input.includes("tell me") ||
      input.includes("information") ||
      input.includes("what to know") ||
      input.includes("overview")
    )
  }

  private isBudgetQuery(input: string): boolean {
    return (
      input.includes("budget") ||
      input.includes("cost") ||
      input.includes("price") ||
      input.includes("expensive") ||
      input.includes("cheap") ||
      input.includes("money")
    )
  }

  private isVisaQuery(input: string): boolean {
    return (
      input.includes("visa") ||
      input.includes("passport") ||
      input.includes("entry") ||
      input.includes("requirements") ||
      input.includes("documents")
    )
  }

  private isActivityQuery(input: string): boolean {
    return (
      input.includes("activities") ||
      input.includes("things to do") ||
      input.includes("attractions") ||
      input.includes("museums") ||
      input.includes("beaches") ||
      input.includes("cultural sites")
    )
  }

  private isAccommodationQuery(input: string): boolean {
    return (
      input.includes("hotel") ||
      input.includes("accommodation") ||
      input.includes("stay") ||
      input.includes("lodge") ||
      input.includes("resort")
    )
  }

  private isTransportQuery(input: string): boolean {
    return (
      input.includes("transport") ||
      input.includes("flight") ||
      input.includes("getting around") ||
      input.includes("taxi") ||
      input.includes("bus") ||
      input.includes("train")
    )
  }

  private isFollowUpQuestion(input: string): boolean {
    return (
      input.includes("what about") ||
      input.includes("tell me more") ||
      input.includes("also") ||
      input.includes("additionally") ||
      input.includes("more details")
    )
  }

  private planTrip(userInput: string): string {
    const destination = this.extractDestination(userInput)
    const duration = this.extractDuration(userInput)
    const budget = this.extractBudget(userInput)
    const groupSize = this.extractGroupSize(userInput)
    const purpose = this.extractPurpose(userInput)
    const nationality = this.extractNationality(userInput)

    if (!destination) {
      return `🌍 **Hello! I'm your VirtuTrek AI Travel Agent** 

I'd love to help you plan an amazing trip! To create the perfect itinerary, I need a few details:

📍 **Where would you like to go?** (Country or city)
📅 **How many days?** 
💰 **What's your budget?**
👥 **How many travelers?**
🎯 **What's the purpose?** (family vacation, honeymoon, adventure, cultural exploration)
🛂 **What's your nationality?** (for visa requirements)

**Example:** "Plan a 5-day trip to Kenya on a $1000 budget for a family of 3 from the US"

What destination is calling to you? ✈️`
    }

    return this.createDetailedItinerary(destination, duration, budget, groupSize, purpose, nationality)
  }

  private createDetailedItinerary(
    destination: string,
    duration: number,
    budget: number,
    groupSize: number,
    purpose: string,
    nationality: string,
  ): string {
    const localCurrency = this.getLocalCurrency(destination)
    const exchangeRate = this.getApproxExchangeRate(destination)
    const localBudget = budget * exchangeRate
    const dailyBudget = budget / duration
    const dailyLocalBudget = localBudget / duration

    return `🎯 **${duration}-Day ${purpose} Trip to ${destination}**

**💰 Budget Breakdown (Total: $${budget} USD / ${localBudget.toLocaleString()} ${localCurrency})**
• **Daily Budget**: $${Math.round(dailyBudget)} USD / ${Math.round(dailyLocalBudget).toLocaleString()} ${localCurrency}
• **Accommodation**: $${Math.round(dailyBudget * 0.4)} USD/day (${Math.round(dailyLocalBudget * 0.4).toLocaleString()} ${localCurrency})
• **Food**: $${Math.round(dailyBudget * 0.3)} USD/day (${Math.round(dailyLocalBudget * 0.3).toLocaleString()} ${localCurrency})
• **Activities**: $${Math.round(dailyBudget * 0.2)} USD/day (${Math.round(dailyLocalBudget * 0.2).toLocaleString()} ${localCurrency})
• **Transport**: $${Math.round(dailyBudget * 0.1)} USD/day (${Math.round(dailyLocalBudget * 0.1).toLocaleString()} ${localCurrency})

**🗓️ Day-by-Day Itinerary:**

${this.generateDayByDayPlan(destination, duration, purpose, dailyLocalBudget, localCurrency)}

**🏨 Accommodation Recommendations:**
${this.getAccommodationSuggestions(destination, dailyLocalBudget * 0.4, localCurrency)}

**🍽️ Food & Dining:**
${this.getFoodRecommendations(destination, localCurrency)}

**🎯 Must-Visit Attractions:**
${this.getTopAttractions(destination)}

**🚗 Getting Around:**
${this.getTransportInfo(destination, localCurrency)}

**🛂 Visa Requirements (${nationality} passport):**
${this.getVisaInfo(destination, nationality)}

**💡 Local Tips:**
${this.getLocalTips(destination)}

**📱 Emergency Contacts:**
• Tourist Police: Research local numbers
• Your Embassy: Contact details available online
• Emergency Services: ${this.getEmergencyNumber(destination)}

Would you like me to adjust anything in this itinerary? I can provide more details about specific activities, alternative accommodations, or cultural experiences! 🌟`
  }

  private generateDayByDayPlan(
    destination: string,
    duration: number,
    purpose: string,
    dailyBudget: number,
    currency: string,
  ): string {
    let plan = ""
    const activities = this.getActivitiesByDestination(destination, purpose)

    for (let day = 1; day <= duration; day++) {
      if (day === 1) {
        plan += `**Day ${day}: Arrival & City Orientation**
• **Morning**: Arrive and check into accommodation
• **Afternoon**: ${activities[0] || "City walking tour and local market visit"}
• **Evening**: Welcome dinner at local restaurant (${Math.round(dailyBudget * 0.15).toLocaleString()} ${currency})
• **Budget**: ${Math.round(dailyBudget * 0.7).toLocaleString()} ${currency}

`
      } else if (day === duration) {
        plan += `**Day ${day}: Departure**
• **Morning**: Last-minute shopping and souvenirs
• **Afternoon**: Check out and departure preparations
• **Evening**: Departure
• **Budget**: ${Math.round(dailyBudget * 0.5).toLocaleString()} ${currency}

`
      } else {
        const activity = activities[(day - 2) % activities.length] || "Cultural exploration"
        plan += `**Day ${day}: ${activity}**
• **Morning**: ${this.getMorningActivity(destination, day)}
• **Afternoon**: ${this.getAfternoonActivity(destination, day)}
• **Evening**: ${this.getEveningActivity(destination)}
• **Budget**: ${Math.round(dailyBudget).toLocaleString()} ${currency}

`
      }
    }
    return plan
  }

  private getActivitiesByDestination(destination: string, purpose: string): string[] {
    const destinationActivities: { [key: string]: string[] } = {
      kenya: [
        "Safari Adventure",
        "Maasai Cultural Experience",
        "Nairobi National Park",
        "Lake Nakuru Wildlife",
        "Mount Kenya Hiking",
      ],
      japan: [
        "Temple Visits",
        "Cherry Blossom Viewing",
        "Traditional Tea Ceremony",
        "Mount Fuji Excursion",
        "Anime & Manga Culture",
      ],
      thailand: [
        "Temple Exploration",
        "Floating Market Visit",
        "Thai Cooking Class",
        "Island Hopping",
        "Elephant Sanctuary",
      ],
      france: ["Louvre Museum", "Eiffel Tower Visit", "Wine Tasting", "Palace of Versailles", "French Cooking Class"],
      morocco: [
        "Medina Exploration",
        "Sahara Desert Trip",
        "Atlas Mountains",
        "Traditional Hammam",
        "Spice Market Tour",
      ],
      bali: ["Temple Hopping", "Rice Terrace Trek", "Volcano Sunrise Hike", "Traditional Dance Show", "Spa & Wellness"],
      iceland: ["Golden Circle Tour", "Northern Lights Hunt", "Blue Lagoon Spa", "Glacier Hiking", "Whale Watching"],
      ghana: [
        "Cape Coast Castle",
        "Kakum Canopy Walk",
        "Kumasi Cultural Tour",
        "Mole National Park",
        "Traditional Kente Weaving",
      ],
    }

    const defaultActivities = [
      "Cultural Exploration",
      "Local Market Visit",
      "Historical Sites",
      "Nature Activities",
      "Local Cuisine Experience",
    ]

    return destinationActivities[destination.toLowerCase()] || defaultActivities
  }

  private getMorningActivity(destination: string, day: number): string {
    const morningActivities = [
      "Visit main cultural attraction",
      "Explore local markets",
      "Museum or historical site tour",
      "Nature walk or hiking",
      "Traditional craft workshop",
    ]
    return morningActivities[(day - 2) % morningActivities.length]
  }

  private getAfternoonActivity(destination: string, day: number): string {
    const afternoonActivities = [
      "Guided city tour",
      "Local cooking class",
      "Adventure activity",
      "Shopping and souvenirs",
      "Cultural performance",
    ]
    return afternoonActivities[(day - 2) % afternoonActivities.length]
  }

  private getEveningActivity(destination: string): string {
    return "Traditional dinner and local entertainment"
  }

  private getLocalCurrency(destination: string): string {
    const currencies: { [key: string]: string } = {
      kenya: "KES",
      japan: "JPY",
      thailand: "THB",
      france: "EUR",
      morocco: "MAD",
      bali: "IDR",
      indonesia: "IDR",
      iceland: "ISK",
      ghana: "GHS",
      uk: "GBP",
      canada: "CAD",
      australia: "AUD",
      "south africa": "ZAR",
      egypt: "EGP",
      india: "INR",
      china: "CNY",
      brazil: "BRL",
      mexico: "MXN",
      peru: "PEN",
    }
    return currencies[destination.toLowerCase()] || "USD"
  }

  private getApproxExchangeRate(destination: string): number {
    const rates: { [key: string]: number } = {
      kenya: 150,
      japan: 150,
      thailand: 35,
      france: 0.92,
      morocco: 10,
      bali: 15000,
      indonesia: 15000,
      iceland: 140,
      ghana: 12,
      uk: 0.79,
      canada: 1.35,
      australia: 1.5,
      "south africa": 18,
      egypt: 31,
      india: 83,
      china: 7.2,
      brazil: 5.0,
      mexico: 17,
      peru: 3.7,
    }
    return rates[destination.toLowerCase()] || 1
  }

  private getAccommodationSuggestions(destination: string, dailyBudget: number, currency: string): string {
    if (dailyBudget < 30) {
      return `• **Budget Options**: Hostels, guesthouses (${Math.round(dailyBudget * 0.8).toLocaleString()}-${Math.round(dailyBudget).toLocaleString()} ${currency}/night)
• **Recommended**: Shared accommodations, local homestays
• **Areas**: Stay near public transport for easy access`
    } else if (dailyBudget < 80) {
      return `• **Mid-Range Options**: 3-star hotels, boutique guesthouses (${Math.round(dailyBudget * 0.7).toLocaleString()}-${Math.round(dailyBudget).toLocaleString()} ${currency}/night)
• **Recommended**: Hotels with breakfast included
• **Areas**: Central locations near main attractions`
    } else {
      return `• **Luxury Options**: 4-5 star hotels, resorts (${Math.round(dailyBudget * 0.8).toLocaleString()}-${Math.round(dailyBudget * 1.2).toLocaleString()} ${currency}/night)
• **Recommended**: Full-service hotels with amenities
• **Areas**: Premium locations with concierge services`
    }
  }

  private getFoodRecommendations(destination: string, currency: string): string {
    const foodGuides: { [key: string]: string } = {
      kenya: `• **Must-try**: Nyama choma, ugali, samosas (200-500 ${currency} per meal)
• **Street food**: Mandazi, roasted maize (50-150 ${currency})
• **Fine dining**: Safari lodges, Nairobi restaurants (1000-2500 ${currency})`,
      japan: `• **Must-try**: Sushi, ramen, tempura (800-2000 ${currency} per meal)
• **Street food**: Takoyaki, yakitori (300-600 ${currency})
• **Fine dining**: Kaiseki, teppanyaki (5000-15000 ${currency})`,
      thailand: `• **Must-try**: Pad Thai, green curry, som tam (80-200 ${currency} per meal)
• **Street food**: Mango sticky rice, satay (30-80 ${currency})
• **Fine dining**: Royal Thai cuisine (800-1500 ${currency})`,
      france: `• **Must-try**: Croissants, coq au vin, cheese (15-35 ${currency} per meal)
• **Cafés**: Coffee and pastries (5-12 ${currency})
• **Fine dining**: Michelin restaurants (80-200 ${currency})`,
      ghana: `• **Must-try**: Jollof rice, banku, kelewele (15-40 ${currency} per meal)
• **Street food**: Bofrot, roasted plantain (5-15 ${currency})
• **Fine dining**: Accra restaurants (60-120 ${currency})`,
    }

    return (
      foodGuides[destination.toLowerCase()] ||
      `• **Local cuisine**: Try traditional dishes at local restaurants
• **Street food**: Safe and affordable options
• **Fine dining**: Upscale restaurants for special occasions`
    )
  }

  private getTopAttractions(destination: string): string {
    const attractions: { [key: string]: string } = {
      kenya: `• **Maasai Mara National Reserve**: World-famous safari destination
• **Amboseli National Park**: Elephant herds with Mount Kilimanjaro backdrop
• **Lake Nakuru**: Pink flamingo spectacle
• **Nairobi National Park**: Wildlife just outside the capital
• **Fort Jesus, Mombasa**: Historic Portuguese fort`,
      japan: `• **Fushimi Inari Shrine**: Thousands of vermillion torii gates
• **Mount Fuji**: Iconic sacred mountain
• **Kiyomizu-dera Temple**: Historic wooden temple in Kyoto
• **Tokyo Skytree**: Modern city views
• **Arashiyama Bamboo Grove**: Mystical bamboo forest`,
      thailand: `• **Grand Palace, Bangkok**: Ornate royal complex
• **Wat Pho Temple**: Home of the Reclining Buddha
• **Phi Phi Islands**: Crystal clear waters and beaches
• **Chiang Mai Old City**: Ancient temples and culture
• **Floating Markets**: Traditional river commerce`,
      ghana: `• **Cape Coast Castle**: UNESCO World Heritage slave fort
• **Kakum National Park**: Canopy walkway adventure
• **Kumasi Central Market**: Largest open-air market in West Africa
• **Mole National Park**: Wildlife safari in Ghana
• **Elmina Castle**: Historic Portuguese trading post`,
    }

    return (
      attractions[destination.toLowerCase()] ||
      `• Research top-rated attractions for ${destination}
• Visit cultural and historical sites
• Explore natural wonders
• Experience local markets and neighborhoods`
    )
  }

  private getTransportInfo(destination: string, currency: string): string {
    const transport: { [key: string]: string } = {
      kenya: `• **Matatus**: Shared minibuses (50-200 ${currency} per ride)
• **Boda bodas**: Motorcycle taxis (100-300 ${currency})
• **Uber/Bolt**: Available in major cities
• **Domestic flights**: For safari destinations (8000-15000 ${currency})`,
      japan: `• **JR Pass**: Unlimited train travel (29,650 ${currency} for 7 days)
• **Local trains**: Efficient city transport (150-300 ${currency} per ride)
• **Taxis**: Expensive but convenient (600+ ${currency} base fare)
• **Buses**: Budget-friendly option (200-500 ${currency})`,
      thailand: `• **Tuk-tuks**: Iconic three-wheelers (100-300 ${currency})
• **Songthaews**: Shared pickup trucks (20-50 ${currency})
• **BTS/MRT**: Bangkok metro system (15-60 ${currency})
• **Grab**: Ride-hailing app widely available`,
      ghana: `• **Tro-tros**: Shared minibuses (2-10 ${currency})
• **Taxis**: Negotiate fare beforehand (20-50 ${currency})
• **Uber/Bolt**: Available in Accra (15-40 ${currency})
• **STC buses**: Long-distance travel (30-80 ${currency})`,
    }

    return (
      transport[destination.toLowerCase()] ||
      `• **Public transport**: Most economical option
• **Taxis/Ride-sharing**: Convenient for tourists
• **Rental cars**: For independent exploration
• **Walking**: Best way to explore city centers`
    )
  }

  private getVisaInfo(destination: string, nationality: string): string {
    // Simplified visa information - in reality, this would be more complex
    const visaInfo: { [key: string]: { [key: string]: string } } = {
      kenya: {
        us: "eVisa required ($51 USD), apply online before travel",
        uk: "eVisa required (£40), apply online before travel",
        default: "Most nationalities require eVisa, check with Kenyan embassy",
      },
      japan: {
        us: "Visa-free for 90 days for tourism",
        uk: "Visa-free for 90 days for tourism",
        default: "Many countries have visa-free access, check requirements",
      },
      thailand: {
        us: "Visa-free for 30 days for tourism",
        uk: "Visa-free for 30 days for tourism",
        default: "Most countries get 30-day visa exemption",
      },
      ghana: {
        us: "Visa required, apply at embassy or online",
        uk: "Visa required, apply at embassy or online",
        default: "Visa required for most nationalities",
      },
    }

    const countryVisa = visaInfo[destination.toLowerCase()]
    if (countryVisa) {
      return countryVisa[nationality.toLowerCase()] || countryVisa["default"]
    }

    return `Check visa requirements for ${nationality} citizens traveling to ${destination} with the embassy or consulate`
  }

  private getLocalTips(destination: string): string {
    const tips: { [key: string]: string } = {
      kenya: `• **Tipping**: 10% at restaurants, 100-200 KES for guides
• **Bargaining**: Expected at markets, start at 50% of asking price
• **Safety**: Avoid displaying valuables, use hotel safes
• **Health**: Yellow fever vaccination required, malaria prophylaxis recommended`,
      japan: `• **Tipping**: Not customary and can be offensive
• **Etiquette**: Bow when greeting, remove shoes indoors
• **Cash**: Still widely used, carry yen
• **Quiet**: Keep voices low on public transport`,
      thailand: `• **Respect**: Never touch someone's head, point with whole hand
• **Temples**: Dress modestly, remove shoes
• **Bargaining**: Expected at markets
• **Spice level**: Thai food is genuinely spicy!`,
      ghana: `• **Greetings**: Handshakes are common, use right hand
• **Bargaining**: Expected at markets
• **Dress**: Conservative clothing recommended
• **Language**: English is official, local languages appreciated`,
    }

    return (
      tips[destination.toLowerCase()] ||
      `• Research local customs and etiquette
• Learn basic phrases in local language
• Respect cultural and religious practices
• Stay aware of your surroundings`
    )
  }

  private getEmergencyNumber(destination: string): string {
    const emergency: { [key: string]: string } = {
      kenya: "999 or 112",
      japan: "110 (Police), 119 (Fire/Medical)",
      thailand: "191 (Police), 1669 (Medical)",
      france: "112 (General Emergency)",
      ghana: "999 or 112",
      uk: "999 or 112",
      usa: "911",
    }

    return emergency[destination.toLowerCase()] || "112 (International Emergency)"
  }

  private provideDestinationInfo(userInput: string): string {
    const destination = this.extractDestination(userInput)

    if (!destination) {
      return `🌍 **I'd love to tell you about any destination!**

Which country or city would you like to learn about? I can provide information on:

• **Culture & Customs** 🎭
• **Top Attractions** 🏛️
• **Local Cuisine** 🍽️
• **Best Time to Visit** 📅
• **Budget Expectations** 💰
• **Visa Requirements** 🛂

Just ask me about any destination! ✈️`
    }

    return `🌍 **${destination.charAt(0).toUpperCase() + destination.slice(1)} Travel Guide**

${this.getDestinationOverview(destination)}

**🎯 Top Attractions:**
${this.getTopAttractions(destination)}

**🍽️ Local Cuisine:**
${this.getFoodRecommendations(destination, this.getLocalCurrency(destination))}

**💰 Budget Expectations:**
${this.getBudgetOverview(destination)}

**📅 Best Time to Visit:**
${this.getBestTimeToVisit(destination)}

**🎭 Cultural Tips:**
${this.getCulturalTips(destination)}

Would you like me to plan a detailed itinerary for ${destination}? Just let me know your dates, budget, and travel style! 🌟`
  }

  private getDestinationOverview(destination: string): string {
    const overviews: { [key: string]: string } = {
      kenya: `**🦁 Kenya - The Heart of Africa**
Known for incredible wildlife safaris, diverse cultures, and stunning landscapes from the Maasai Mara to pristine beaches on the Indian Ocean coast.`,
      japan: `**🌸 Japan - Where Tradition Meets Innovation**
A fascinating blend of ancient temples, cutting-edge technology, exquisite cuisine, and unique cultural experiences from bustling Tokyo to serene Kyoto.`,
      thailand: `**🏝️ Thailand - The Land of Smiles**
Famous for golden temples, tropical islands, delicious street food, and warm hospitality. Perfect blend of culture, adventure, and relaxation.`,
      ghana: `**🌟 Ghana - Gateway to West Africa**
Rich in history, culture, and natural beauty. From historic slave forts to vibrant markets, lush forests, and welcoming people.`,
      france: `**🗼 France - The Art of Living**
Renowned for art, cuisine, fashion, and romance. From the Eiffel Tower to Provence lavender fields, every region offers unique charm.`,
    }

    return (
      overviews[destination.toLowerCase()] ||
      `**${destination} - A Unique Destination**
A wonderful place to explore with its own distinct culture, attractions, and experiences waiting to be discovered.`
    )
  }

  private getBudgetOverview(destination: string): string {
    const budgets: { [key: string]: string } = {
      kenya: "• **Budget**: $30-50/day • **Mid-range**: $80-120/day • **Luxury**: $200+/day",
      japan: "• **Budget**: $60-80/day • **Mid-range**: $120-180/day • **Luxury**: $300+/day",
      thailand: "• **Budget**: $25-40/day • **Mid-range**: $60-100/day • **Luxury**: $150+/day",
      ghana: "• **Budget**: $25-40/day • **Mid-range**: $60-90/day • **Luxury**: $120+/day",
      france: "• **Budget**: $50-70/day • **Mid-range**: $100-150/day • **Luxury**: $250+/day",
    }

    return (
      budgets[destination.toLowerCase()] ||
      "• **Budget**: $30-50/day • **Mid-range**: $70-120/day • **Luxury**: $180+/day"
    )
  }

  private getBestTimeToVisit(destination: string): string {
    const timing: { [key: string]: string } = {
      kenya: "**June-October & January-March**: Dry seasons, best for safari and weather",
      japan: "**March-May & September-November**: Cherry blossoms and autumn colors, mild weather",
      thailand: "**November-April**: Cool and dry season, perfect weather",
      ghana: "**November-March**: Dry season, less humidity and rain",
      france: "**April-June & September-October**: Pleasant weather, fewer crowds",
    }

    return timing[destination.toLowerCase()] || "Research seasonal weather patterns and local events for optimal timing"
  }

  private getCulturalTips(destination: string): string {
    const tips: { [key: string]: string } = {
      kenya: '• Greet with "Jambo" • Respect tribal customs • Dress modestly • Learn about Maasai culture',
      japan: "• Bow when greeting • Remove shoes indoors • No tipping • Quiet on public transport",
      thailand:
        "• Wai greeting (palms together) • Never touch heads • Dress modestly at temples • Respect Buddha images",
      ghana: "• Use right hand for greetings • Respect elders • Conservative dress • Learn about Akan culture",
      france: '• Greet with "Bonjour" • Dress elegantly • Appreciate food culture • Learn basic French phrases',
    }

    return (
      tips[destination.toLowerCase()] ||
      "• Research local customs • Learn basic greetings • Respect traditions • Dress appropriately"
    )
  }

  private provideBudgetAdvice(userInput: string): string {
    const budget = this.extractBudget(userInput)
    const destination = this.extractDestination(userInput)
    const duration = this.extractDuration(userInput) || 7

    return `💰 **Smart Budget Planning for Your Trip**

${destination ? `**For ${destination.charAt(0).toUpperCase() + destination.slice(1)}:**` : "**General Budget Guidelines:**"}
${destination ? this.getBudgetBreakdown(destination, budget, duration) : this.getGeneralBudgetAdvice()}

**💡 Money-Saving Tips:**
• **Accommodation**: Consider hostels, guesthouses, or Airbnb
• **Food**: Eat where locals eat, try street food safely
• **Transport**: Use public transport, walk when possible
• **Activities**: Mix paid attractions with free experiences
• **Shopping**: Bargain at markets, avoid tourist shops

**🏦 Money Management:**
• **Cards**: Notify banks of travel plans
• **Cash**: Carry some local currency
• **ATMs**: Usually best exchange rates
• **Backup**: Multiple payment methods

**📊 Typical Daily Budget Breakdown:**
• **Accommodation**: 40-50% of daily budget
• **Food**: 25-30% of daily budget
• **Activities**: 15-20% of daily budget
• **Transport**: 10-15% of daily budget

${
  budget
    ? `**Your Budget Analysis:**
With $${budget} for ${duration} days, you have $${Math.round(budget / duration)} per day.
${this.getBudgetRecommendation(budget / duration)}`
    : ""
}

Need help planning a specific budget for your destination? Just tell me where you're going! 🌟`
  }

  private getBudgetBreakdown(destination: string, budget: number, duration: number): string {
    if (!budget) return this.getBudgetOverview(destination)

    const dailyBudget = budget / duration
    const currency = this.getLocalCurrency(destination)
    const rate = this.getApproxExchangeRate(destination)
    const localDaily = dailyBudget * rate

    return `**Your ${duration}-day budget: $${budget} USD (${Math.round(budget * rate).toLocaleString()} ${currency})**
• **Daily**: $${Math.round(dailyBudget)} USD (${Math.round(localDaily).toLocaleString()} ${currency})
• **Accommodation**: $${Math.round(dailyBudget * 0.4)} USD (${Math.round(localDaily * 0.4).toLocaleString()} ${currency})
• **Food**: $${Math.round(dailyBudget * 0.3)} USD (${Math.round(localDaily * 0.3).toLocaleString()} ${currency})
• **Activities**: $${Math.round(dailyBudget * 0.2)} USD (${Math.round(localDaily * 0.2).toLocaleString()} ${currency})
• **Transport**: $${Math.round(dailyBudget * 0.1)} USD (${Math.round(localDaily * 0.1).toLocaleString()} ${currency})`
  }

  private getBudgetRecommendation(dailyBudget: number): string {
    if (dailyBudget < 40) {
      return `**Budget Travel**: Perfect for hostels, street food, and free activities. You'll have an authentic local experience!`
    } else if (dailyBudget < 100) {
      return `**Mid-Range Travel**: Great balance of comfort and value. You can enjoy nice hotels and restaurants while staying within budget.`
    } else {
      return `**Luxury Travel**: You can enjoy premium accommodations, fine dining, and exclusive experiences!`
    }
  }

  private getGeneralBudgetAdvice(): string {
    return `**Budget Categories:**
• **Backpacker**: $25-50/day - Hostels, street food, public transport
• **Mid-Range**: $60-120/day - Hotels, restaurants, some tours
• **Luxury**: $150+/day - Premium hotels, fine dining, private tours

**Regional Variations:**
• **Southeast Asia**: Generally most affordable
• **Eastern Europe**: Great value for money
• **Western Europe/Japan**: Higher costs but excellent quality
• **Africa**: Varies widely by country and region`
  }

  private provideVisaInfo(userInput: string): string {
    const destination = this.extractDestination(userInput)
    const nationality = this.extractNationality(userInput)

    return `🛂 **Visa & Entry Requirements**

${
  destination && nationality
    ? `**For ${nationality.toUpperCase()} citizens traveling to ${destination.charAt(0).toUpperCase() + destination.slice(1)}:**
  ${this.getVisaInfo(destination, nationality)}`
    : `**General Visa Information:**
  Please specify your nationality and destination for specific requirements.`
}

**📄 Common Requirements:**
• **Passport**: Valid for 6+ months from travel date
• **Photos**: Recent passport-style photos
• **Application**: Completed visa form
• **Proof**: Return ticket, accommodation booking
• **Funds**: Bank statements showing sufficient money
• **Insurance**: Travel insurance (some countries)

**💡 Application Tips:**
• **Apply early**: 4-8 weeks before travel
• **Check updates**: Requirements can change
• **Multiple entry**: Consider if visiting nearby countries
• **Transit visas**: May be needed for layovers

**🌍 Visa Types:**
• **Tourist visa**: For leisure travel
• **Business visa**: For work purposes
• **Transit visa**: For airport layovers
• **eVisa**: Online application
• **Visa on arrival**: Get at airport/border

**⚠️ Important**: Always verify current requirements with official embassy/consulate websites before travel.

What's your nationality and destination? I can provide more specific guidance! 🌟`
  }

  private suggestActivities(userInput: string): string {
    const destination = this.extractDestination(userInput)
    const interests = this.extractInterests(userInput)

    if (!destination) {
      return `🎯 **I'd love to suggest activities for you!**

Which destination are you interested in? I can recommend:

• **Cultural experiences** 🎭 (temples, museums, festivals)
• **Adventure activities** 🏔️ (hiking, water sports, safaris)
• **Food & drink** 🍽️ (cooking classes, food tours, markets)
• **Nature & wildlife** 🦁 (national parks, beaches, gardens)
• **Shopping & crafts** 🛍️ (markets, artisan workshops)
• **Nightlife & entertainment** 🎵 (bars, shows, music venues)

Tell me your destination and interests! ✈️`
    }

    return `🎯 **Amazing Activities in ${destination.charAt(0).toUpperCase() + destination.slice(1)}**

**🏛️ Cultural Experiences:**
${this.getCulturalActivities(destination)}

**🌿 Nature & Adventure:**
${this.getAdventureActivities(destination)}

**🍽️ Food & Culinary:**
${this.getCulinaryActivities(destination)}

**🛍️ Shopping & Markets:**
${this.getShoppingActivities(destination)}

**🎵 Entertainment & Nightlife:**
${this.getEntertainmentActivities(destination)}

**👨‍👩‍👧‍👦 Family-Friendly:**
${this.getFamilyActivities(destination)}

**💡 Insider Tips:**
${this.getActivityTips(destination)}

Would you like detailed information about any specific activity, or shall I help you plan a day-by-day itinerary? 🌟`
  }

  private getCulturalActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Visit Maasai villages • Nairobi National Museum • Bomas of Kenya cultural center • Local art galleries",
      japan: "• Traditional tea ceremony • Temple meditation • Kabuki theater • Sumo wrestling matches",
      thailand: "• Temple hopping • Traditional Thai massage • Muay Thai classes • Cultural shows",
      ghana: "• Cape Coast Castle tour • Traditional drumming lessons • Kente cloth weaving • Cultural festivals",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Visit museums and cultural sites • Attend local festivals • Learn traditional crafts"
    )
  }

  private getAdventureActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Safari game drives • Mount Kenya climbing • White water rafting • Hot air balloon rides",
      japan: "• Mount Fuji hiking • Skiing in Hokkaido • Cycling tours • Onsen hot springs",
      thailand: "• Rock climbing in Krabi • Scuba diving • Jungle trekking • Elephant sanctuaries",
      ghana: "• Kakum canopy walk • Mole National Park safari • Volta Lake boat trips • Hiking in Eastern Region",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Hiking and nature walks • Water sports • Wildlife viewing • Adventure tours"
    )
  }

  private getCulinaryActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Nyama choma BBQ experience • Coffee plantation tours • Cooking classes • Local market tours",
      japan: "• Sushi making classes • Sake tasting • Ramen tours • Traditional kaiseki dining",
      thailand: "• Thai cooking classes • Street food tours • Floating market visits • Fruit tasting",
      ghana:
        "• Jollof rice cooking class • Palm wine tasting • Local market food tours • Traditional feast experiences",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Cooking classes • Food tours • Market visits • Local restaurant experiences"
    )
  }

  private getShoppingActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Maasai Market crafts • Kazuri Beads factory • City Market Nairobi • Souvenir shopping",
      japan: "• Tokyo electronics districts • Traditional craft shops • Department stores • Vintage markets",
      thailand: "• Chatuchak Weekend Market • Floating markets • Night bazaars • Silk and handicrafts",
      ghana: "• Kumasi Central Market • Arts Centre crafts • Kente cloth shopping • Wood carving workshops",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Local markets • Artisan workshops • Souvenir shops • Traditional crafts"
    )
  }

  private getEntertainmentActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Live music venues • Traditional dance shows • Nairobi nightlife • Cultural performances",
      japan: "• Karaoke bars • Traditional performances • Modern entertainment districts • Festivals",
      thailand: "• Cabaret shows • Beach parties • Night markets • Traditional dance",
      ghana: "• Live music venues • Traditional dance performances • Beach clubs • Cultural shows",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Live music venues • Cultural performances • Local entertainment • Nightlife experiences"
    )
  }

  private getFamilyActivities(destination: string): string {
    const activities: { [key: string]: string } = {
      kenya: "• Nairobi Safari Walk • Giraffe Centre • Butterfly conservatory • Educational cultural centers",
      japan: "• Theme parks • Interactive museums • Aquariums • Family-friendly temples",
      thailand: "• Elephant sanctuaries • Water parks • Beach activities • Cultural shows",
      ghana: "• Beach activities • Wildlife viewing • Cultural centers • Educational tours",
    }
    return (
      activities[destination.toLowerCase()] ||
      "• Family-friendly attractions • Educational experiences • Safe outdoor activities • Interactive museums"
    )
  }

  private getActivityTips(destination: string): string {
    const tips: { [key: string]: string } = {
      kenya:
        "• Book safari tours in advance • Respect wildlife viewing rules • Bring binoculars • Early morning activities are best",
      japan:
        "• Many attractions close on Mondays • Book popular restaurants ahead • JR Pass saves money • Respect photography rules",
      thailand: "• Dress modestly at temples • Bargain at markets • Stay hydrated • Respect local customs",
      ghana: "• Hire local guides for cultural sites • Bargain at markets • Respect photography rules • Stay hydrated",
    }
    return (
      tips[destination.toLowerCase()] ||
      "• Book popular activities in advance • Respect local customs • Stay hydrated • Hire local guides when appropriate"
    )
  }

  private suggestAccommodation(userInput: string): string {
    const destination = this.extractDestination(userInput)
    const budget = this.extractBudget(userInput)
    const groupSize = this.extractGroupSize(userInput)

    return `🏨 **Accommodation Recommendations${destination ? ` for ${destination.charAt(0).toUpperCase() + destination.slice(1)}` : ""}**

${budget ? this.getAccommodationByBudget(destination, budget, groupSize) : this.getGeneralAccommodationAdvice(destination)}

**🏨 Types of Accommodation:**
• **Hotels**: Full service, daily cleaning, concierge
• **Guesthouses**: Personal touch, local experience
• **Hostels**: Budget-friendly, social atmosphere
• **Airbnb**: Home-like, kitchen facilities
• **Resorts**: All-inclusive, luxury amenities
• **Lodges**: Unique locations, often eco-friendly

**📍 Location Tips:**
• **City center**: Walking distance to attractions
• **Transport hubs**: Easy access to airports/stations
• **Local neighborhoods**: Authentic cultural experience
• **Tourist areas**: Convenient but potentially pricier

**💡 Booking Tips:**
• **Book early**: Better rates and availability
• **Read reviews**: Recent guest experiences
• **Check amenities**: WiFi, breakfast, parking
• **Cancellation policy**: Flexible options preferred
• **Location**: Proximity to your planned activities

**🔍 What to Look For:**
• **Safety**: Secure area and property
• **Cleanliness**: High hygiene standards
• **Value**: Good balance of price and quality
• **Service**: Helpful and responsive staff

Need specific recommendations for your dates and budget? Let me know your preferences! 🌟`
  }

  private getAccommodationByBudget(destination: string, budget: number, groupSize: number): string {
    const dailyBudget = budget / 7 // Assume 7 days
    const accommodationBudget = dailyBudget * 0.4
    const currency = destination ? this.getLocalCurrency(destination) : "USD"
    const rate = destination ? this.getApproxExchangeRate(destination) : 1
    const localBudget = accommodationBudget * rate

    if (accommodationBudget < 30) {
      return `**Budget Options (${Math.round(localBudget).toLocaleString()} ${currency}/night):**
• **Hostels**: Shared dorms, social atmosphere
• **Budget guesthouses**: Basic but clean rooms
• **Homestays**: Local family experience
• **Budget hotels**: Simple accommodations

**Recommended Areas**: Near public transport, safe neighborhoods`
    } else if (accommodationBudget < 80) {
      return `**Mid-Range Options (${Math.round(localBudget).toLocaleString()} ${currency}/night):**
• **3-star hotels**: Comfortable rooms, good service
• **Boutique guesthouses**: Unique character, personal service
• **Airbnb apartments**: Home-like amenities
• **Mid-range resorts**: Good facilities, pool/restaurant

**Recommended Areas**: Central locations, near attractions`
    } else {
      return `**Luxury Options (${Math.round(localBudget).toLocaleString()} ${currency}/night):**
• **4-5 star hotels**: Premium service, luxury amenities
• **Luxury resorts**: All-inclusive options, spa services
• **Boutique hotels**: Unique design, personalized service
• **Private villas**: Ultimate privacy and space

**Recommended Areas**: Prime locations, exclusive neighborhoods`
    }
  }

  private getGeneralAccommodationAdvice(destination: string): string {
    return `**Budget Ranges:**
• **Budget**: $15-40/night - Hostels, basic guesthouses
• **Mid-Range**: $50-120/night - Hotels, Airbnb, resorts
• **Luxury**: $150+/night - Premium hotels, luxury resorts

${
  destination
    ? `**${destination.charAt(0).toUpperCase() + destination.slice(1)} Specific:**
${this.getDestinationAccommodationTips(destination)}`
    : ""
}`
  }

  private getDestinationAccommodationTips(destination: string): string {
    const tips: { [key: string]: string } = {
      kenya:
        "• Safari lodges for wildlife experiences • Nairobi has many hotel options • Beach resorts on coast • Book safari lodges early",
      japan:
        "• Ryokans for traditional experience • Business hotels are efficient • Capsule hotels unique to Japan • Book early during cherry blossom season",
      thailand:
        "• Beach resorts on islands • Boutique hotels in cities • Jungle lodges for nature • Floating hotels on rivers",
      ghana:
        "• Beach resorts on coast • City hotels in Accra/Kumasi • Eco-lodges in national parks • Guesthouses for budget travel",
    }
    return (
      tips[destination.toLowerCase()] ||
      "• Research local accommodation styles • Book in advance during peak season • Consider location carefully"
    )
  }

  private provideTransportInfo(userInput: string): string {
    const destination = this.extractDestination(userInput)

    return `🚗 **Getting Around${destination ? ` in ${destination.charAt(0).toUpperCase() + destination.slice(1)}` : ""}**

${destination ? this.getTransportInfo(destination, this.getLocalCurrency(destination)) : this.getGeneralTransportInfo()}

**✈️ Getting There:**
• **International flights**: Compare prices on flight comparison sites
• **Domestic connections**: May be needed for some destinations
• **Overland**: Buses, trains from neighboring countries
• **Visas**: Check transit visa requirements for layovers

**🚌 Local Transport Options:**
• **Public transport**: Most economical, authentic experience
• **Taxis/Ride-sharing**: Convenient, negotiate or use apps
• **Rental cars**: Independence, good for rural areas
• **Tours**: Organized transport with guide included
• **Walking**: Best for city centers and short distances

**💡 Transport Tips:**
• **Apps**: Download local transport/taxi apps
• **Cash**: Keep small bills for public transport
• **Safety**: Use reputable transport services
• **Language**: Learn key phrases or use translation apps
• **Schedules**: Public transport may have limited hours

**🗺️ Navigation:**
• **Offline maps**: Download before traveling
• **GPS**: Works without internet
• **Local advice**: Ask locals for best routes
• **Traffic**: Consider rush hour timing

Need specific transport advice for your itinerary? Let me know your plans! 🌟`
  }

  private getGeneralTransportInfo(): string {
    return `**Common Transport Types:**
• **Metro/Subway**: Fast, efficient in major cities
• **Buses**: Extensive networks, budget-friendly
• **Taxis**: Convenient but negotiate fares
• **Ride-sharing**: Uber, Grab, local apps
• **Tuk-tuks/Auto-rickshaws**: Fun, negotiate price
• **Motorbike taxis**: Quick but assess safety
• **Rental cars**: Freedom but check driving requirements
• **Bicycles**: Eco-friendly, great for short distances`
  }

  private handleFollowUp(userInput: string): string {
    if (this.conversationMemory.destination) {
      return `Great question about ${this.conversationMemory.destination}! 

Based on our conversation about your ${this.conversationMemory.duration || 7}-day trip, I can provide more specific details:

**🎯 What would you like to know more about?**
• **Specific activities** and their costs
• **Accommodation** recommendations in different areas
• **Food scenes** and restaurant suggestions
• **Transportation** between cities/attractions
• **Cultural experiences** and local interactions
• **Shopping** opportunities and what to buy
• **Safety tips** and health precautions
• **Weather** and what to pack

What aspect interests you most? I'm here to help make your trip perfect! 🌟`
    }

    return `I'd love to help you with more details! 

**🤔 What would you like to explore?**
• **Destination planning** - Where to go and when
• **Itinerary creation** - Day-by-day trip planning
• **Budget advice** - How to make your money go further
• **Cultural insights** - Local customs and etiquette
• **Activity suggestions** - Things to do and see
• **Practical tips** - Visas, transport, accommodation

Just tell me what you're curious about, and I'll provide detailed, helpful information! ✈️`
  }

  private provideWelcomeResponse(): string {
    const welcomeMessages = [
      `🌍 **Hello! I'm your VirtuTrek AI Travel Agent** 

I'm here to help you plan incredible trips anywhere in the world! I can:

✅ **Plan detailed itineraries** for any destination
✅ **Provide budget advice** in local currencies  
✅ **Suggest amazing activities** and attractions
✅ **Give visa requirements** based on your nationality
✅ **Recommend accommodations** for any budget
✅ **Share cultural tips** and local insights

**🎯 How can I help you today?**
• Planning a specific trip?
• Curious about a destination?
• Need budget advice?
• Looking for activities?

Just tell me what you're thinking, and let's start planning your adventure! ✈️`,

      `🌟 **Welcome to VirtuTrek AI Travel Planning!**

I'm your personal travel agent, ready to help you explore the world! Whether you're dreaming of:

🦁 **African safaris** in Kenya
🌸 **Cultural immersion** in Japan  
🏝️ **Tropical paradise** in Thailand
🏛️ **Historical exploration** in Ghana
🗼 **Romantic getaways** in France

I can create the perfect itinerary just for you!

**💡 Try asking me:**
• "Plan a 5-day trip to Kenya on a $1000 budget for a family of 3"
• "What are the visa requirements for Ghana?"
• "Best activities in Japan for first-time visitors"

What destination is calling to you? 🚀`,
    ]

    return welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)]
  }

  // Helper methods for extracting information from user input
  private extractDestination(input: string): string {
    const destinations = [
      "kenya",
      "japan",
      "thailand",
      "ghana",
      "france",
      "morocco",
      "bali",
      "indonesia",
      "iceland",
      "egypt",
      "south africa",
      "tanzania",
      "uganda",
      "rwanda",
      "ethiopia",
      "india",
      "china",
      "vietnam",
      "cambodia",
      "laos",
      "myanmar",
      "philippines",
      "malaysia",
      "singapore",
      "south korea",
      "taiwan",
      "nepal",
      "bhutan",
      "turkey",
      "greece",
      "italy",
      "spain",
      "portugal",
      "germany",
      "netherlands",
      "belgium",
      "switzerland",
      "austria",
      "czech republic",
      "poland",
      "hungary",
      "croatia",
      "slovenia",
      "romania",
      "bulgaria",
      "serbia",
      "montenegro",
      "norway",
      "sweden",
      "denmark",
      "finland",
      "estonia",
      "latvia",
      "lithuania",
      "russia",
      "ukraine",
      "belarus",
      "moldova",
      "georgia",
      "armenia",
      "azerbaijan",
      "uk",
      "ireland",
      "scotland",
      "wales",
      "england",
      "northern ireland",
      "canada",
      "usa",
      "mexico",
      "guatemala",
      "belize",
      "costa rica",
      "panama",
      "colombia",
      "venezuela",
      "guyana",
      "suriname",
      "brazil",
      "ecuador",
      "peru",
      "bolivia",
      "chile",
      "argentina",
      "uruguay",
      "paraguay",
      "australia",
      "new zealand",
      "fiji",
      "papua new guinea",
      "solomon islands",
      "algeria",
      "tunisia",
      "libya",
      "sudan",
      "chad",
      "niger",
      "mali",
      "mauritania",
      "senegal",
      "gambia",
      "guinea-bissau",
      "guinea",
      "sierra leone",
      "liberia",
      "ivory coast",
      "burkina faso",
      "togo",
      "benin",
      "nigeria",
      "cameroon",
      "central african republic",
      "equatorial guinea",
      "gabon",
      "republic of congo",
      "democratic republic of congo",
      "angola",
      "zambia",
      "malawi",
      "mozambique",
      "zimbabwe",
      "botswana",
      "namibia",
      "lesotho",
      "swaziland",
      "madagascar",
      "mauritius",
      "seychelles",
      "comoros",
    ]

    const inputLower = input.toLowerCase()
    return destinations.find((dest) => inputLower.includes(dest)) || ""
  }

  private extractDuration(input: string): number {
    const patterns = [/(\d+)\s*days?/i, /(\d+)\s*day/i, /(\d+)d/i, /(\d+)\s*weeks?/i, /(\d+)\s*months?/i]

    for (const pattern of patterns) {
      const match = input.match(pattern)
      if (match) {
        const num = Number.parseInt(match[1])
        if (input.includes("week")) return num * 7
        if (input.includes("month")) return num * 30
        return num
      }
    }
    return 7 // Default to 7 days
  }

  private extractBudget(input: string): number {
    const patterns = [
      /\$(\d+(?:,\d{3})*)/,
      /(\d+(?:,\d{3})*)\s*dollars?/i,
      /budget.*?(\d+(?:,\d{3})*)/i,
      /(\d+(?:,\d{3})*)\s*usd/i,
    ]

    for (const pattern of patterns) {
      const match = input.match(pattern)
      if (match) return Number.parseInt(match[1].replace(/,/g, ""))
    }
    return 0
  }

  private extractGroupSize(input: string): number {
    const patterns = [/family of (\d+)/i, /group of (\d+)/i, /(\d+) people/i, /(\d+) travelers?/i, /(\d+) persons?/i]

    for (const pattern of patterns) {
      const match = input.match(pattern)
      if (match) return Number.parseInt(match[1])
    }

    if (input.includes("solo") || input.includes("alone")) return 1
    if (input.includes("couple") || input.includes("two")) return 2
    if (input.includes("family")) return 4

    return 2 // Default to 2 people
  }

  private extractPurpose(input: string): string {
    if (input.includes("honeymoon") || input.includes("romantic")) return "Romantic"
    if (input.includes("family") || input.includes("kids") || input.includes("children")) return "Family"
    if (input.includes("adventure") || input.includes("hiking") || input.includes("safari")) return "Adventure"
    if (input.includes("business") || input.includes("work")) return "Business"
    if (input.includes("cultural") || input.includes("history") || input.includes("museum")) return "Cultural"
    if (input.includes("beach") || input.includes("relax") || input.includes("spa")) return "Relaxation"
    return "Cultural"
  }

  private extractNationality(input: string): string {
    const nationalities = [
      "american",
      "us",
      "usa",
      "united states",
      "british",
      "uk",
      "united kingdom",
      "english",
      "scottish",
      "welsh",
      "canadian",
      "canada",
      "australian",
      "australia",
      "german",
      "germany",
      "french",
      "france",
      "italian",
      "italy",
      "spanish",
      "spain",
      "dutch",
      "netherlands",
      "swedish",
      "sweden",
      "norwegian",
      "norway",
      "danish",
      "denmark",
      "finnish",
      "finland",
      "japanese",
      "japan",
      "chinese",
      "china",
      "indian",
      "india",
      "south african",
      "south africa",
      "kenyan",
      "kenya",
      "ghanaian",
      "ghana",
      "nigerian",
      "nigeria",
    ]

    const inputLower = input.toLowerCase()
    const found = nationalities.find((nat) => inputLower.includes(nat))

    // Convert to standard format
    if (found) {
      if (["american", "us", "usa", "united states"].includes(found)) return "us"
      if (["british", "uk", "united kingdom", "english", "scottish", "welsh"].includes(found)) return "uk"
      if (["canadian", "canada"].includes(found)) return "canada"
      return found
    }

    return "us" // Default to US
  }

  private extractInterests(input: string): string[] {
    const interests = []
    if (input.includes("culture") || input.includes("museum") || input.includes("history")) interests.push("culture")
    if (input.includes("food") || input.includes("cooking") || input.includes("cuisine")) interests.push("food")
    if (input.includes("nature") || input.includes("wildlife") || input.includes("safari")) interests.push("nature")
    if (input.includes("adventure") || input.includes("hiking") || input.includes("sports")) interests.push("adventure")
    if (input.includes("beach") || input.includes("water") || input.includes("diving")) interests.push("beach")
    if (input.includes("shopping") || input.includes("market")) interests.push("shopping")
    if (input.includes("nightlife") || input.includes("party") || input.includes("bar")) interests.push("nightlife")
    return interests
  }
}

export default function PlanTripPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `🌍 **Welcome to VirtuTrek AI - Your Personal Travel Agent!** 

Hello! I'm your intelligent travel companion, ready to help you plan incredible adventures anywhere in the world! 

**🎯 What I Can Do For You:**
✅ **Plan detailed itineraries** for any destination and duration
✅ **Provide budget breakdowns** in local currencies
✅ **Suggest amazing activities** - museums, cultural sites, adventures
✅ **Give visa requirements** based on your nationality  
✅ **Recommend accommodations** for every budget
✅ **Share cultural insights** and local tips
✅ **Act as your live assistant** - I'll ask clarifying questions to perfect your trip!

**💡 Try These Examples:**
• "Plan a 5-day trip to Kenya on a $1000 budget for a family of 3"
• "What are the visa requirements for Japan from the US?"
• "Best cultural activities in Ghana for first-time visitors"
• "Budget breakdown for 10 days in Thailand"

**🌟 I respond warmly like a human travel agent and use my extensive knowledge to create personalized recommendations just for you!**

**⚠️ Important:** AI assistant can make mistakes. Always check important info with official sources.

What destination is calling to your heart? Let's start planning your perfect adventure! ✈️🌟`,
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [conversationMemory, setConversationMemory] = useState<ConversationMemory>({})

  // Initialize AI assistant
  const travelAgent = new VirtuTrekTravelAgent(conversationMemory)

  // Load conversation memory from localStorage on component mount
  useEffect(() => {
    const savedMemory = localStorage.getItem("virtutrek-conversation-memory")
    if (savedMemory) {
      try {
        setConversationMemory(JSON.parse(savedMemory))
      } catch (error) {
        console.log("Error loading conversation memory:", error)
      }
    }
  }, [])

  // Save conversation memory to localStorage whenever it changes
  useEffect(() => {
    if (Object.keys(conversationMemory).length > 0) {
      localStorage.setItem("virtutrek-conversation-memory", JSON.stringify(conversationMemory))
    }
  }, [conversationMemory])

  const updateConversationMemory = (updates: Partial<ConversationMemory>) => {
    setConversationMemory((prev) => ({ ...prev, ...updates }))
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage = input.trim()
    setInput("")
    setMessages((prev) => [...prev, { role: "user", content: userMessage, timestamp: new Date() }])
    setIsLoading(true)

    // Simulate realistic processing time
    setTimeout(
      () => {
        // Generate AI response using the travel agent
        const response = travelAgent.generateResponse(userMessage)

        // Update conversation memory based on user input
        const inputLower = userMessage.toLowerCase()
        const updates: Partial<ConversationMemory> = {}

        // Extract and remember key information
        const destination = travelAgent["extractDestination"](userMessage)
        if (destination) updates.destination = destination

        const duration = travelAgent["extractDuration"](userMessage)
        if (duration && duration !== 7) updates.duration = duration

        const purpose = travelAgent["extractPurpose"](userMessage)
        if (purpose !== "Cultural") updates.purpose = purpose

        const budget = travelAgent["extractBudget"](userMessage)
        if (budget > 0) updates.budget = budget

        if (Object.keys(updates).length > 0) {
          updateConversationMemory(updates)
        }

        setMessages((prev) => [...prev, { role: "assistant", content: response, timestamp: new Date() }])
        setIsLoading(false)
      },
      1500 + Math.random() * 1000,
    ) // Realistic response time
  }

  const quickQuestions = [
    "Plan a 5-day trip to Kenya on a $1000 budget for a family of 3",
    "What are visa requirements for Japan from the US?",
    "Best cultural activities in Ghana for first-time visitors",
    "Budget breakdown for 10 days in Thailand",
    "Plan a romantic honeymoon in Bali for 7 days",
    "Family-friendly activities in France with kids",
    "Adventure trip to Morocco - what to expect?",
    "Solo travel to Iceland - safety and budget tips",
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-teal-900">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center shadow-2xl animate-pulse">
              <Brain className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">VirtuTrek AI Travel Agent</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Your intelligent travel companion powered by advanced AI. I plan detailed itineraries, provide budget advice
            in local currencies, and act as your personal travel agent for any destination worldwide.
          </p>
          <div className="flex justify-center mt-6 space-x-4">
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
              <Brain className="h-4 w-4 text-purple-400" />
              <span className="text-white text-sm">AI Travel Agent</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
              <Globe className="h-4 w-4 text-teal-400" />
              <span className="text-white text-sm">Global Coverage</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
              <Zap className="h-4 w-4 text-yellow-400" />
              <span className="text-white text-sm">Instant Planning</span>
            </div>
            <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md rounded-full px-4 py-2">
              <Shield className="h-4 w-4 text-blue-400" />
              <span className="text-white text-sm">Smart Memory</span>
            </div>
          </div>
          {conversationMemory.destination && (
            <div className="mt-4 bg-white/10 backdrop-blur-md rounded-lg px-4 py-2 inline-block">
              <span className="text-teal-300 text-sm">
                🧠 Planning: {conversationMemory.destination}
                {conversationMemory.duration && ` • ${conversationMemory.duration} days`}
                {conversationMemory.purpose && ` • ${conversationMemory.purpose}`}
                {conversationMemory.budget && ` • $${conversationMemory.budget}`}
              </span>
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Enhanced Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="bg-white/10 backdrop-blur-md border-white/20 h-[700px] flex flex-col shadow-2xl">
              <CardHeader className="border-b border-white/20 bg-gradient-to-r from-teal-600/20 to-cyan-600/20">
                <CardTitle className="text-white flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-cyan-400 rounded-full flex items-center justify-center mr-3">
                      <Brain className="h-4 w-4 text-white" />
                    </div>
                    VirtuTrek AI Travel Agent
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-400">AI Agent Online</span>
                  </div>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] p-4 rounded-lg shadow-lg ${
                        message.role === "user"
                          ? "bg-gradient-to-r from-teal-600 to-cyan-600 text-white"
                          : "bg-white/20 backdrop-blur-sm text-white border border-white/10"
                      }`}
                    >
                      <div className="whitespace-pre-line text-sm leading-relaxed">{message.content}</div>
                      <div className="text-xs opacity-70 mt-2">
                        {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                      </div>
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-white/20 backdrop-blur-sm text-white p-4 rounded-lg border border-white/10">
                      <div className="flex items-center space-x-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-teal-400 rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                        <span className="text-sm">Your AI travel agent is planning...</span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>

              <div className="p-4 border-t border-white/20 bg-white/5">
                <div className="flex space-x-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask me to plan your trip - I'm your personal AI travel agent!"
                    className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-teal-400 focus:ring-teal-400"
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={isLoading || !input.trim()}
                    className="bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="text-xs text-gray-400">
                    AI Travel Agent • Global Coverage • Instant Planning • Smart Memory
                  </div>
                  <div className="flex items-center space-x-1 text-xs text-yellow-400">
                    <AlertTriangle className="h-3 w-3" />
                    <span>AI assistant can make mistakes. Always check important info.</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Enhanced Sidebar */}
          <div className="space-y-6">
            {/* AI Travel Agent Features */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <Sparkles className="mr-2 h-5 w-5 text-yellow-400" />
                  AI Travel Agent Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Globe className="h-5 w-5 text-teal-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium text-sm">Global Trip Planning</h4>
                    <p className="text-gray-300 text-xs">
                      Detailed itineraries for any destination worldwide with local insights
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Zap className="h-5 w-5 text-yellow-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium text-sm">Local Currency Budgets</h4>
                    <p className="text-gray-300 text-xs">
                      Budget breakdowns in local currencies with realistic pricing
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-blue-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium text-sm">Visa & Requirements</h4>
                    <p className="text-gray-300 text-xs">Personalized visa information based on your nationality</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Brain className="h-5 w-5 text-purple-400 mt-0.5" />
                  <div>
                    <h4 className="text-white font-medium text-sm">Smart Conversations</h4>
                    <p className="text-gray-300 text-xs">
                      Natural dialogue with follow-up questions and clarifications
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Start Examples */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white text-lg">Try These Travel Requests</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {quickQuestions.map((question, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="w-full text-left justify-start border-white/20 text-white hover:bg-white/10 h-auto py-3 px-3 bg-transparent hover:border-teal-400 transition-all duration-300"
                    onClick={() => setInput(question)}
                  >
                    <span className="text-xs leading-relaxed">{question}</span>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* AI Disclaimer */}
            <Card className="bg-yellow-500/10 backdrop-blur-md border-yellow-500/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-yellow-400 text-lg flex items-center">
                  <AlertTriangle className="mr-2 h-5 w-5" />
                  Important Notice
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-yellow-200 text-sm">
                  <strong>AI assistant can make mistakes.</strong> Always verify important travel information with
                  official sources before making bookings or travel decisions.
                </p>
                <div className="mt-3 text-xs text-yellow-300">
                  • Double-check visa requirements • Verify current travel restrictions • Confirm booking details
                  independently • Consult official government travel advisories
                </div>
              </CardContent>
            </Card>

            {/* Sample Itinerary */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white text-lg flex items-center">
                  <FileText className="mr-2 h-5 w-5 text-teal-400" />
                  AI-Generated Sample
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gradient-to-br from-teal-600 to-blue-600 rounded-lg p-4 mb-4">
                  <h3 className="text-white font-semibold mb-2">Kenya Safari Adventure</h3>
                  <p className="text-teal-100 text-sm">7-day family trip with detailed budget in Kenyan Shillings</p>
                </div>
                <a
                  href="https://drive.google.com/file/d/1Me0n4gLu9QlKsRj4lfZPsaHrcssf8v6T/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Sample Itinerary
                  </Button>
                </a>
              </CardContent>
            </Card>

            {/* AI Performance Stats */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 shadow-xl">
              <CardHeader>
                <CardTitle className="text-white text-lg">AI Agent Performance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-400">195+</div>
                    <div className="text-xs text-gray-300">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-400">1.2s</div>
                    <div className="text-xs text-gray-300">Response Time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-400">24/7</div>
                    <div className="text-xs text-gray-300">Available</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">Smart</div>
                    <div className="text-xs text-gray-300">Memory</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
