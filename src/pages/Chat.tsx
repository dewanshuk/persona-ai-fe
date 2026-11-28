import { useCallback, useEffect, useRef, useState } from 'react'
import CopyButton from '../components/CopyButton'
import Markdown from '../components/Markdown'
import { askQuestion } from '../lib/api'

interface Message {
  id: number
  role: 'user' | 'assistant'
  text: string
  error?: boolean
}

let nextId = 1

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)
  const endRef = useRef<HTMLDivElement>(null)
  const taRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, loading])

  useEffect(() => {
    const ta = taRef.current
    if (!ta) return
    ta.style.height = 'auto'
    ta.style.height = Math.min(ta.scrollHeight, 168) + 'px'
  }, [input])

  const send = useCallback(async () => {
    const q = input.trim()
    if (!q || loading) return
    setInput('')
    setMessages((m) => [...m, { id: nextId++, role: 'user', text: q }])
    setLoading(true)
    const ctrl = new AbortController()
    abortRef.current = ctrl
    try {
      const answer = await askQuestion(q, ctrl.signal)
      setMessages((m) => [...m, { id: nextId++, role: 'assistant', text: answer }])
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) {
        setMessages((m) => [
          ...m,
          { id: nextId++, role: 'assistant', text: 'Something went wrong. Please try again.', error: true },
        ])
      }
    } finally {
      setLoading(false)
      abortRef.current = null
      taRef.current?.focus()
    }
  }, [input, loading])

  const stop = () => abortRef.current?.abort()

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      send()
    }
  }

  return (
    <main className="chat">
      <div className="stream" role="log" aria-live="polite">
        <div className="stream-inner">
          {messages.length === 0 && !loading && (
            <section className="empty">
              <h1>Ask me anything<br />about Divyanshu.</h1>
              <p>Experience, current role, projects and where to find his work.</p>
            </section>
          )}

          {messages.map((m) => (
            <article key={m.id} className={`msg ${m.role}${m.error ? ' error' : ''}`}>
              <div className="bubble glass">
                {m.role === 'user' ? <p className="plain">{m.text}</p> : <Markdown>{m.text}</Markdown>}
              </div>
              <CopyButton text={m.text} label={m.role === 'user' ? 'Copy your message' : 'Copy response'} />
            </article>
          ))}

          {loading && (
            <article className="msg assistant" aria-label="Thinking">
              <div className="bubble glass typing">
                <span /><span /><span />
              </div>
            </article>
          )}
          <div ref={endRef} />
        </div>
      </div>

      <form
        className="composer-wrap"
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
      >
        <div className="composer glass">
          <textarea
            ref={taRef}
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type your question"
            aria-label="Your question"
          />
          {loading ? (
            <button type="button" className="act stop" onClick={stop} aria-label="Stop response">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="3" /></svg>
              <span>Stop</span>
            </button>
          ) : (
            <button type="submit" className="act send" disabled={!input.trim()} aria-label="Send message">
              <span>Send</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </button>
          )}
        </div>
      </form>
    </main>
  )
}
