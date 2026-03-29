'use client'

import { useState, useRef, useEffect } from 'react'

const API = process.env.NEXT_PUBLIC_API_URL

const SUGGESTIONS = [
  'Why did you buy INFY today?',
  'What was your best trade this week?',
  'How many scalp trades ran today?',
]

export default function ChatAgent() {
  const [messages, setMessages] = useState([
    { role: 'agent', text: 'Hey. Ask me anything about my trades — strategy, timing, P&L.' }
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    // Prevent scrolling on initial page load by checking message count
    if (messages.length > 1 || thinking) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, thinking])

  const send = async (question) => {
    const q = question || input.trim()
    if (!q || thinking) return
    setInput('')
    setMessages(prev => [...prev, { role: 'user', text: q }])
    setThinking(true)
    try {
      const res = await fetch(`${API}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q }),
      })
      const data = await res.json()
      setMessages(prev => [...prev, { role: 'agent', text: data.answer || 'No response.' }])
    } catch {
      setMessages(prev => [...prev, { role: 'agent', text: 'Could not reach the agent. Is the backend running?' }])
    } finally {
      setThinking(false)
    }
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <div className="chat-section fade-in" style={{ animationDelay: '320ms' }}>
      <div className="section-title">Ask the Agent</div>
      <div className="glass chat-box">
        <div className="chat-messages">
          {messages.map((m, i) => (
            <div key={i} className={`msg msg-${m.role}`}>{m.text}</div>
          ))}
          {thinking && <div className="msg-thinking">Agent is thinking...</div>}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => send(s)}
              disabled={thinking}
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: 100,
                padding: '5px 12px',
                color: 'rgba(255,255,255,0.45)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => e.target.style.color = '#fff'}
              onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,0.45)'}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="chat-input-row">
          <input
            className="chat-input"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKey}
            placeholder="Why did you skip trading at 11AM?"
            disabled={thinking}
          />
          <button className="chat-btn" onClick={() => send()} disabled={thinking || !input.trim()}>
            Ask →
          </button>
        </div>
      </div>
    </div>
  )
}