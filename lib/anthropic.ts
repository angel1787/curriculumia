export async function callAnthropic(prompt: string, maxTokens = 2000): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY!;

  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  const data = await response.json();

  if (!response.ok || data.type === "error") {
    const msg = data.error?.message || JSON.stringify(data);
    throw new Error(`Anthropic API error (${response.status}): ${msg}`);
  }

  const text = data.content?.[0]?.text;
  if (!text) {
    throw new Error(`Respuesta vacia de Anthropic. Raw: ${JSON.stringify(data)}`);
  }

  return text;
}

export function hasAnthropicKey() {
  return !!process.env.ANTHROPIC_API_KEY;
}

export function hasOpenAIKey() {
  return !!process.env.OPENAI_API_KEY;
}
