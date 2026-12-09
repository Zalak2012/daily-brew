import { useState } from 'react';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001').replace(/\/$/, '');

const QUICK_PROMPTS = [
  'How long does cold brew last once opened?',
  'How much caffeine is in one 200 ml bottle?',
  'Cold brew kitne din chalega?',
  'Where is my order #DB1042?',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: "Hi! I'm Brew Buddy. Ask me anything about Daily Brew cold brew, ingredients, storage, caffeine, offers, or orders.",
  metrics: null,
};

export default function Chatbot({ isOpen, onToggle }) {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  async function sendQuestion(rawText) {
    const question = rawText.trim();
    if (!question || isLoading) return;

    setErrorMsg('');
    const userMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
      metrics: null,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      const assistantMessage = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        text: data.answer || 'No response received.',
        metrics: data.metrics || null,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setErrorMsg(
        err.message || 'Unable to reach Brew Buddy server. Check that the backend is running.'
      );
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendQuestion(input);
  }

  return (
    <div className="chatbot-wrapper">
      {!isOpen ? (
        <button
          type="button"
          className="chatbot-fab"
          onClick={onToggle}
          aria-label="Open Brew Buddy AI Assistant"
        >
          <span className="chatbot-fab-dot" aria-hidden="true" />
          <span>Ask Brew Buddy</span>
        </button>
      ) : (
        <section className="chatbot-panel" aria-label="Brew Buddy AI Assistant">
          <header className="chatbot-header">
            <div>
              <h2 className="chatbot-title">Brew Buddy AI</h2>
              <p className="chatbot-subtitle">Daily Brew Support Assistant</p>
            </div>
            <button
              type="button"
              className="chatbot-close"
              onClick={onToggle}
              aria-label="Close Brew Buddy chat"
            >
              ✕
            </button>
          </header>

          <div className="chatbot-prompts" aria-label="Suggested questions">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="prompt-chip"
                onClick={() => sendQuestion(prompt)}
                disabled={isLoading}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chat-bubble ${msg.role === 'user' ? 'chat-bubble--user' : 'chat-bubble--bot'}`}
              >
                <p>{msg.text}</p>
                {msg.metrics && (
                  <span className="chat-meta">
                    {msg.metrics.llm_called
                      ? `${msg.metrics.input_tokens ?? '?'} in / ${msg.metrics.output_tokens ?? '?'} out tokens • ${msg.metrics.latency_s}s`
                      : `Instant safe response (0 LLM tokens) • ${msg.metrics.intent}`}
                  </span>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="chat-bubble chat-bubble--bot chat-bubble--loading">
                Brew Buddy is thinking...
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="chatbot-error" role="alert">
              {errorMsg}
            </div>
          )}

          <form className="chatbot-form" onSubmit={handleSubmit}>
            <label htmlFor="brew-buddy-input" className="sr-only">
              Ask Brew Buddy a question
            </label>
            <input
              id="brew-buddy-input"
              type="text"
              className="chatbot-input"
              placeholder="Ask about storage, caffeine, offers..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
            />
            <button
              type="submit"
              className="btn-primary chatbot-send"
              disabled={isLoading || !input.trim()}
            >
              Send
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
