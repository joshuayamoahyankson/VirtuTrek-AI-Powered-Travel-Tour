import { type NextRequest, NextResponse } from "next/server"
import { travelAI } from "@/lib/ai-integrations"

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Generate enhanced AI response with real-time data
    const response = await travelAI.generateEnhancedResponse(message, history || [])

    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
      disclaimer: "AI assistant can make mistakes. Always check important info.",
    })
  } catch (error) {
    console.error("Chat API error:", error)
    return NextResponse.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
