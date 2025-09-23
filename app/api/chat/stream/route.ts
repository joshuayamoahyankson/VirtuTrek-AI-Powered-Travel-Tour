import type { NextRequest } from "next/server"
import { travelAI } from "@/lib/ai-integrations"
import { StreamingTextResponse } from "ai"

export async function POST(req: NextRequest) {
  try {
    const { message, history } = await req.json()

    if (!message) {
      return new Response("Message is required", { status: 400 })
    }

    // Stream enhanced AI response
    const result = await travelAI.streamEnhancedResponse(message, history || [])

    return new StreamingTextResponse(result.toAIStream())
  } catch (error) {
    console.error("Stream API error:", error)
    return new Response("Failed to stream response", { status: 500 })
  }
}
