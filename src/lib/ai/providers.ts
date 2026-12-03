import "server-only";
import { EMBEDDING_DIMENSIONS, getChatConfig, getEmbeddingConfig } from "@/lib/ai/config";

export type ChatTurn = { role: "user" | "assistant"; content: string };

export class AiNotConfiguredError extends Error {
  constructor(what: string) {
    super(`${what} is not configured. See README → "AI configuration".`);
    this.name = "AiNotConfiguredError";
  }
}

async function postJson(url: string, body: unknown, headers: Record<string, string>, timeoutMs = 45000) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs),
    cache: "no-store",
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`AI provider error ${res.status}: ${text.slice(0, 400)}`);
  }
  return JSON.parse(text);
}

/** Generate a chat completion. With `json: true` the model is asked to return a single JSON object. */
export async function generateChat({ system, messages, json = false, maxTokens = 700 }: { system: string; messages: ChatTurn[]; json?: boolean; maxTokens?: number }): Promise<string> {
  const cfg = getChatConfig();
  if (!cfg.configured) throw new AiNotConfiguredError("The AI chat provider");

  switch (cfg.provider) {
    case "anthropic": {
      const data = await postJson(
        "https://api.anthropic.com/v1/messages",
        {
          model: cfg.model,
          max_tokens: maxTokens,
          system: json ? `${system}\n\nRespond with a single valid JSON object and nothing else.` : system,
          messages,
        },
        { "x-api-key": cfg.apiKey, "anthropic-version": "2023-06-01" },
      );
      return (data.content || []).filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("");
    }
    case "gemini": {
      const data = await postJson(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:generateContent`,
        {
          systemInstruction: { parts: [{ text: system }] },
          contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
          generationConfig: { maxOutputTokens: maxTokens, ...(json ? { responseMimeType: "application/json" } : {}) },
        },
        { "x-goog-api-key": cfg.apiKey },
      );
      return data.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text || "").join("") || "";
    }
    case "openai":
    case "openai-compatible":
    default: {
      const data = await postJson(
        `${cfg.baseUrl}/chat/completions`,
        {
          model: cfg.model,
          messages: [{ role: "system", content: system }, ...messages],
          max_completion_tokens: maxTokens * 4, // reasoning models spend tokens before answering
          ...(json ? { response_format: { type: "json_object" } } : {}),
        },
        { Authorization: `Bearer ${cfg.apiKey}` },
      );
      return data.choices?.[0]?.message?.content || "";
    }
  }
}

/** Create 1536-dimensional embeddings for a batch of texts. */
export async function embedTexts(texts: string[]): Promise<number[][]> {
  const cfg = getEmbeddingConfig();
  if (!cfg.configured) throw new AiNotConfiguredError("The embedding provider");
  if (!texts.length) return [];

  const out: number[][] = [];
  const batchSize = cfg.provider === "gemini" ? 50 : 96;
  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize).map((t) => t.slice(0, 8000));
    if (cfg.provider === "gemini") {
      const data = await postJson(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(cfg.model)}:batchEmbedContents`,
        {
          requests: batch.map((text) => ({
            model: `models/${cfg.model}`,
            content: { parts: [{ text }] },
            outputDimensionality: EMBEDDING_DIMENSIONS,
          })),
        },
        { "x-goog-api-key": cfg.apiKey },
      );
      out.push(...data.embeddings.map((e: { values: number[] }) => e.values));
    } else {
      const data = await postJson(
        `${cfg.baseUrl}/embeddings`,
        { model: cfg.model, input: batch, dimensions: EMBEDDING_DIMENSIONS },
        { Authorization: `Bearer ${cfg.apiKey}` },
      );
      out.push(...data.data.sort((a: { index: number }, b: { index: number }) => a.index - b.index).map((d: { embedding: number[] }) => d.embedding));
    }
  }
  for (const v of out) {
    if (v.length !== EMBEDDING_DIMENSIONS) {
      throw new Error(`Embedding model returned ${v.length} dimensions; the database expects ${EMBEDDING_DIMENSIONS}.`);
    }
  }
  return out;
}

export function toPgVector(v: number[]) {
  return `[${v.join(",")}]`;
}
