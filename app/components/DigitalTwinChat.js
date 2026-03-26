"use client";

import { useState } from "react";

const starterQuestions = [
  "What kind of QA roles fit Listya best right now?",
  "Summarise Listya's automation experience for a recruiter.",
  "What are Listya's strongest transferable skills?",
];

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "I’m Listya’s Digital Twin. Ask me about her career, testing experience, strengths, or the kinds of roles she’s targeting.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function submitQuestion(question) {
    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) {
      return;
    }

    const nextMessages = [
      ...messages,
      { role: "user", content: trimmedQuestion },
    ];

    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/digital-twin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: nextMessages,
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Unable to reach the digital twin.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        { role: "assistant", content: payload.reply },
      ]);
    } catch (submissionError) {
      setError(
        submissionError.message ||
          "Something went wrong while contacting the digital twin.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    submitQuestion(input);
  }

  return (
    <section
      className="section-card digital-twin-card"
      data-testid="digital-twin-section"
    >
      <div className="digital-twin-header" data-testid="digital-twin-header">
        <div data-testid="digital-twin-heading-group">
          <p className="section-label" data-testid="digital-twin-label">Digital Twin</p>
          <h2 data-testid="digital-twin-heading">Ask AI about Listya&apos;s career.</h2>
        </div>
        <p className="digital-twin-model" data-testid="digital-twin-model">
          OpenRouter • OpenAI:gpt-oss-120b
        </p>
      </div>

      <div
        className="starter-list"
        aria-label="Suggested prompts"
        data-testid="digital-twin-starter-list"
      >
        {starterQuestions.map((question, index) => (
          <button
            className="starter-chip"
            key={question}
            onClick={() => submitQuestion(question)}
            type="button"
            disabled={isLoading}
            data-testid={`digital-twin-starter-${index}`}
          >
            {question}
          </button>
        ))}
      </div>

      <div className="chat-log" aria-live="polite" data-testid="digital-twin-chat-log">
        {messages.map((message, index) => (
          <article
            className={`chat-bubble chat-bubble-${message.role}`}
            key={`${message.role}-${index}`}
            data-testid={`digital-twin-message-${index}`}
            data-message-role={message.role}
          >
            <span
              className="chat-role"
              data-testid={`digital-twin-message-role-${index}`}
            >
              {message.role === "assistant" ? "Digital Twin" : "You"}
            </span>
            <p data-testid={`digital-twin-message-content-${index}`}>
              {message.content}
            </p>
          </article>
        ))}

        {isLoading ? (
          <article
            className="chat-bubble chat-bubble-assistant"
            data-testid="digital-twin-loading-message"
          >
            <span className="chat-role" data-testid="digital-twin-loading-role">
              Digital Twin
            </span>
            <p data-testid="digital-twin-loading-content">
              Thinking through Listya&apos;s background...
            </p>
          </article>
        ) : null}
      </div>

      <form className="chat-form" onSubmit={handleSubmit} data-testid="digital-twin-form">
        <label className="sr-only" htmlFor="digital-twin-input">
          Ask a question about Listya&apos;s career
        </label>
        <textarea
          id="digital-twin-input"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about experience, strengths, achievements, or role fit..."
          rows={3}
          disabled={isLoading}
          data-testid="digital-twin-input"
        />
        <div className="chat-form-footer" data-testid="digital-twin-form-footer">
          {error ? (
            <p className="chat-error" data-testid="digital-twin-error">
              {error}
            </p>
          ) : (
            <span data-testid="digital-twin-error-placeholder" />
          )}
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            data-testid="digital-twin-submit"
          >
            {isLoading ? "Thinking..." : "Send"}
          </button>
        </div>
      </form>
    </section>
  );
}
