import { ChatGoogleGenerativeAI } from '@langchain/google-genai'

const MODEL_NAME = 'gemini-3.5-flash-lite'

export function createGeminiChat(apiKey) {
  return new ChatGoogleGenerativeAI({
    model: MODEL_NAME,
    temperature: 0,
    maxRetries: 0,
    apiKey,
    streaming: true
  })
}
