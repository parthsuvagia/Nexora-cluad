import "server-only";

/**
 * AI provider configuration (all server-side env vars; never exposed to the browser).
 *
 *   AI_PROVIDER         openai | anthropic | gemini | openai-compatible   (default: openai)
 *   AI_API_KEY          API key for the chat provider
 *   AI_MODEL            chat model id (sensible default per provider)
 *   AI_BASE_URL         only for openai-compatible providers (Groq, OpenRouter, Together, Azure, local gateways…)
 *
 *   EMBEDDING_PROVIDER  openai | gemini | openai-compatible | none   (default: same as AI_PROVIDER when supported)
 *   EMBEDDING_API_KEY   defaults to AI_API_KEY
 *   EMBEDDING_MODEL     default text-embedding-3-small (openai) / gemini-embedding-001 (gemini)
 *   EMBEDDING_BASE_URL  only for openai-compatible embeddings
 *
 * Embeddings must be 1536-dimensional to match the database column.
 */

export type ChatProvider = "openai" | "anthropic" | "gemini" | "openai-compatible";
export type EmbeddingProvider = "openai" | "gemini" | "openai-compatible" | "none";

export const EMBEDDING_DIMENSIONS = 1536;

const defaultChatModels: Record<ChatProvider, string> = {
  openai: "gpt-5-mini",
  anthropic: "claude-haiku-5-5",
  gemini: "gemini-2.5-flash",
  "openai-compatible": "",
};

export function getChatConfig() {
  const provider = (process.env.AI_PROVIDER || "openai").toLowerCase() as ChatProvider;
  const apiKey = process.env.AI_API_KEY || (provider === "openai" ? process.env.OPENAI_API_KEY : "") || "";
  const model = process.env.AI_MODEL || defaultChatModels[provider] || "";
  const baseUrl = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  return { provider, apiKey, model, baseUrl, configured: Boolean(apiKey && model) };
}

export function getEmbeddingConfig() {
  const chat = getChatConfig();
  const fallback: EmbeddingProvider = chat.provider === "anthropic" ? "none" : (chat.provider as EmbeddingProvider);
  const provider = (process.env.EMBEDDING_PROVIDER || fallback).toLowerCase() as EmbeddingProvider;
  const apiKey =
    process.env.EMBEDDING_API_KEY ||
    (provider === chat.provider ? chat.apiKey : "") ||
    (provider === "openai" ? process.env.OPENAI_API_KEY || "" : "");
  const model = process.env.EMBEDDING_MODEL || (provider === "gemini" ? "gemini-embedding-001" : "text-embedding-3-small");
  const baseUrl = (process.env.EMBEDDING_BASE_URL || process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
  return { provider, apiKey, model, baseUrl, configured: provider !== "none" && Boolean(apiKey) };
}

export function aiStatus() {
  const c = getChatConfig();
  const e = getEmbeddingConfig();
  return {
    chatProvider: c.provider,
    chatModel: c.model,
    chatConfigured: c.configured,
    embeddingProvider: e.provider,
    embeddingModel: e.model,
    embeddingsConfigured: e.configured,
  };
}
