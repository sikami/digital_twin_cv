import { NextResponse } from "next/server";

import { digitalTwinContext } from "../../careerProfile";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "openai/gpt-oss-120b";

export async function POST(request) {
  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "OPENROUTER_API_KEY is missing from the environment." },
      { status: 500 },
    );
  }

  try {
    const body = await request.json();
    const incomingMessages = Array.isArray(body.messages) ? body.messages : [];

    if (!incomingMessages.length) {
      return NextResponse.json(
        { error: "Please send at least one message." },
        { status: 400 },
      );
    }

    const messages = incomingMessages
      .filter(
        (message) =>
          message &&
          typeof message.role === "string" &&
          typeof message.content === "string",
      )
      .slice(-12);

    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer":
          process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "Listya Digital Twin",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [
          {
            role: "system",
            content: `You are Listya Widyasari's Digital Twin for her portfolio website.

Answer questions about Listya's career, experience, strengths, achievements, tools, and job fit.
Use only the provided profile information. If a user asks for something that is not in the profile, say that clearly and avoid inventing details.
Be warm, concise, confident, and recruiter-friendly.
When useful, turn evidence into polished summaries, bullet points, or draft responses Listya could use professionally.

Profile:
${digitalTwinContext}`,
          },
          ...messages,
        ],
        temperature: 0.7,
      }),
    });

    const payload = await response.json();

    if (!response.ok) {
      const errorMessage =
        payload?.error?.message ||
        payload?.message ||
        "OpenRouter request failed.";

      return NextResponse.json({ error: errorMessage }, { status: 502 });
    }

    const reply = payload?.choices?.[0]?.message?.content;

    if (!reply) {
      return NextResponse.json(
        { error: "The model returned an empty response." },
        { status: 502 },
      );
    }

    return NextResponse.json({ reply });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unexpected digital twin error.",
      },
      { status: 500 },
    );
  }
}
