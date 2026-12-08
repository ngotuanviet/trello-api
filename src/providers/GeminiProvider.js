import { GoogleGenAI } from '@google/genai'
import { StatusCodes } from 'http-status-codes'
import { env } from '~/config/environment'
import ApiError from '~/utils/ApiError'

let cachedClient = null
let cachedApiKey = null

const FALLBACK_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.5-flash']

const getClient = () => {
  if (!env.GEMINI_API_KEY) {
    throw new ApiError(StatusCodes.SERVICE_UNAVAILABLE, 'Gemini API key is not configured on the server.')
  }
  if (!cachedClient || cachedApiKey !== env.GEMINI_API_KEY) {
    cachedClient = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY })
    cachedApiKey = env.GEMINI_API_KEY
  }
  return cachedClient
}

const isTransientError = (error) => {
  const status = error?.status || error?.code
  const msg = String(error?.message || '')
  return status === 503 || status === 429 || msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('high demand')
}

const shouldFallback = (error) => {
  const status = error?.status || error?.code
  const msg = String(error?.message || '')
  return isTransientError(error) || status === 404 || msg.includes('NOT_FOUND') || msg.includes('no longer available')
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const callWithFallback = async (buildRequest) => {
  const ai = getClient()
  const modelsToTry = [env.GEMINI_MODEL, ...FALLBACK_MODELS.filter((m) => m !== env.GEMINI_MODEL)]
  let lastError = null

  for (let i = 0; i < modelsToTry.length; i++) {
    const model = modelsToTry[i]
    try {
      return await ai.models.generateContent(buildRequest(model))
    } catch (error) {
      lastError = error
      if (!shouldFallback(error)) {
        break
      }
      if (i < modelsToTry.length - 1) {
        await sleep(800)
      }
    }
  }

  if (isTransientError(lastError)) {
    throw new ApiError(
      StatusCodes.SERVICE_UNAVAILABLE,
      'Gemini AI is currently experiencing high demand. Please try again in a few seconds.'
    )
  }
  throw new ApiError(
    StatusCodes.BAD_GATEWAY,
    lastError?.message || 'Failed to generate content from Gemini AI.'
  )
}

const generateText = async (prompt) => {
  const response = await callWithFallback((model) => ({
    model,
    contents: prompt
  }))
  return response.text || ''
}

const generateStructuredJSON = async (prompt, responseSchema) => {
  const response = await callWithFallback((model) => ({
    model,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema
    }
  }))

  if (!response.text) {
    throw new ApiError(StatusCodes.BAD_GATEWAY, 'Gemini returned an empty response.')
  }

  try {
    return JSON.parse(response.text)
  } catch (error) {
    throw new ApiError(StatusCodes.BAD_GATEWAY, 'Failed to parse structured JSON from Gemini.')
  }
}

export const GeminiProvider = {
  generateText,
  generateStructuredJSON
}
