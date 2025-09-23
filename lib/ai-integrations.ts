// Real-time travel data integrations and AI capabilities
import { generateText, streamText } from "ai"
import { openai } from "@ai-sdk/openai"

// Travel data APIs and integrations
export interface TravelDataSources {
  weatherAPI: string
  currencyAPI: string
  flightAPI: string
  newsAPI: string
  safetyAPI: string
}

export class RealTimeTravelAI {
  private apiKeys: TravelDataSources
  private model: any

  constructor() {
    this.apiKeys = {
      weatherAPI: process.env.WEATHER_API_KEY || "",
      currencyAPI: process.env.CURRENCY_API_KEY || "",
      flightAPI: process.env.FLIGHT_API_KEY || "",
      newsAPI: process.env.NEWS_API_KEY || "",
      safetyAPI: process.env.SAFETY_API_KEY || "",
    }
    this.model = openai("gpt-4o")
  }

  // Get real-time weather data
  async getWeatherData(destination: string): Promise<any> {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${destination}&appid=${this.apiKeys.weatherAPI}&units=metric`,
      )
      return await response.json()
    } catch (error) {
      console.error("Weather API error:", error)
      return null
    }
  }

  // Get real-time currency exchange rates
  async getCurrencyRates(baseCurrency: string, targetCurrency: string): Promise<any> {
    try {
      const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`)
      const data = await response.json()
      return data.rates[targetCurrency]
    } catch (error) {
      console.error("Currency API error:", error)
      return null
    }
  }

  // Get travel safety information
  async getSafetyInfo(destination: string): Promise<any> {
    try {
      // Using a mock safety API - replace with actual service
      const response = await fetch(`https://api.travel-advisory.info/v1/country/${destination.toLowerCase()}`)
      return await response.json()
    } catch (error) {
      console.error("Safety API error:", error)
      return null
    }
  }

  // Get real-time travel news
  async getTravelNews(destination: string): Promise<any> {
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${destination}+travel&apiKey=${this.apiKeys.newsAPI}&sortBy=publishedAt&pageSize=5`,
      )
      return await response.json()
    } catch (error) {
      console.error("News API error:", error)
      return null
    }
  }

  // Enhanced AI response generation with real-time data
  async generateEnhancedResponse(userInput: string, conversationHistory: any[]): Promise<string> {
    try {
      // Extract destination from user input
      const destination = this.extractDestination(userInput)

      // Gather real-time data
      const [weather, news, safety] = await Promise.all([
        destination ? this.getWeatherData(destination) : null,
        destination ? this.getTravelNews(destination) : null,
        destination ? this.getSafetyInfo(destination) : null,
      ])

      // Create enhanced context with real-time data
      const enhancedContext = this.buildEnhancedContext(userInput, weather, news, safety, conversationHistory)

      // Generate AI response with real-time context
      const { text } = await generateText({
        model: this.model,
        system: `You are VirtuTrek's advanced AI travel assistant with access to real-time data. 
        You provide comprehensive, personalized travel advice using current information.
        Always be helpful, accurate, and engaging. Include real-time data when relevant.
        Format responses with emojis and clear sections for better readability.
        Remember: AI assistant can make mistakes. Always check important info.`,
        prompt: enhancedContext,
        maxTokens: 2000,
        temperature: 0.7,
      })

      return text
    } catch (error) {
      console.error("AI generation error:", error)
      return this.getFallbackResponse(userInput)
    }
  }

  // Stream AI responses for real-time interaction
  async streamEnhancedResponse(userInput: string, conversationHistory: any[]) {
    try {
      const destination = this.extractDestination(userInput)
      const enhancedContext = await this.buildStreamContext(userInput, destination, conversationHistory)

      return streamText({
        model: this.model,
        system: `You are VirtuTrek's advanced AI travel assistant. Provide comprehensive, 
        real-time travel advice. Be conversational and helpful. Include current data when available.
        Remember: AI assistant can make mistakes. Always check important info.`,
        prompt: enhancedContext,
        maxTokens: 2000,
        temperature: 0.7,
      })
    } catch (error) {
      console.error("AI streaming error:", error)
      throw error
    }
  }

  private extractDestination(input: string): string | null {
    const destinations = [
      "japan",
      "tokyo",
      "kyoto",
      "osaka",
      "thailand",
      "bangkok",
      "phuket",
      "chiang mai",
      "bali",
      "indonesia",
      "ubud",
      "seminyak",
      "france",
      "paris",
      "nice",
      "lyon",
      "morocco",
      "marrakech",
      "casablanca",
      "fez",
      "ghana",
      "accra",
      "kumasi",
      "iceland",
      "reykjavik",
      "greece",
      "santorini",
      "athens",
      "mexico",
      "tulum",
      "cancun",
      "patagonia",
      "chile",
      "argentina",
      "zanzibar",
      "tanzania",
    ]

    const inputLower = input.toLowerCase()
    return destinations.find((dest) => inputLower.includes(dest)) || null
  }

  private buildEnhancedContext(userInput: string, weather: any, news: any, safety: any, history: any[]): string {
    let context = `User Query: ${userInput}\n\n`

    if (weather) {
      context += `Current Weather Data:
      - Temperature: ${weather.main?.temp}°C
      - Conditions: ${weather.weather?.[0]?.description}
      - Humidity: ${weather.main?.humidity}%\n\n`
    }

    if (news?.articles) {
      context += `Recent Travel News:
      ${news.articles
        .slice(0, 3)
        .map((article: any) => `- ${article.title} (${new Date(article.publishedAt).toLocaleDateString()})`)
        .join("\n")}\n\n`
    }

    if (safety) {
      context += `Safety Information:
      - Advisory Level: ${safety.data?.advisory?.score || "Not available"}
      - Last Updated: ${safety.data?.advisory?.updated || "Not available"}\n\n`
    }

    if (history.length > 0) {
      context += `Conversation History:
      ${history
        .slice(-3)
        .map((msg) => `${msg.role}: ${msg.content}`)
        .join("\n")}\n\n`
    }

    return context
  }

  private async buildStreamContext(userInput: string, destination: string | null, history: any[]): Promise<string> {
    let context = `User Query: ${userInput}\n\n`

    if (destination) {
      try {
        const weather = await this.getWeatherData(destination)
        if (weather) {
          context += `Current Weather in ${destination}:
          - Temperature: ${weather.main?.temp}°C
          - Conditions: ${weather.weather?.[0]?.description}\n\n`
        }
      } catch (error) {
        console.error("Weather fetch error:", error)
      }
    }

    if (history.length > 0) {
      context += `Recent Conversation:
      ${history
        .slice(-2)
        .map((msg) => `${msg.role}: ${msg.content.slice(0, 100)}...`)
        .join("\n")}\n\n`
    }

    return context
  }

  private getFallbackResponse(userInput: string): string {
    return `🤖 **VirtuTrek AI Assistant**

I'm here to help with your travel planning! While I'm currently experiencing some connectivity issues with real-time data sources, I can still assist you with:

🌍 **Travel Planning Services:**
• Detailed itineraries for any destination
• Budget planning and cost breakdowns  
• Cultural insights and local tips
• Visa and documentation requirements
• Safety and health recommendations
• Accommodation and transportation advice

💡 **How to get the best help:**
• Be specific about your destination and dates
• Mention your budget range and travel style
• Let me know your interests and preferences

⚠️ **Important Note:** AI assistant can make mistakes. Always check important info with official sources.

What destination would you like to explore? I'm ready to create an amazing travel plan for you!`
  }
}

// Export singleton instance
export const travelAI = new RealTimeTravelAI()
