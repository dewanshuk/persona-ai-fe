// Set VITE_CHAT_API_URL in .env to point at the real backend.
// Without it, a local mock returns the sample payload so the UI works now.
const API_URL = import.meta.env.VITE_CHAT_API_URL as string | undefined

export interface ChatResponse {
  answer: string
  sources?: unknown[]
}

const MOCK: ChatResponse = {
  answer:
    "Divyanshu has **4+ years of professional experience** (since June 2022)【1†L1-L3】【2†L2-L3】.  \n\nHe is currently working at **KPMG** as a **Python Full Stack Developer**, a role he has held since **July 2025** and continues to hold today【1†L1-L3】【3†L1-L3】.  \n\nHis public profiles are:  \n- LinkedIn: https://www.linkedin.com/in/divyanshu20/【4†L5-L7】  \n- GitHub: https://github.com/dewanshuk【4†L5-L7】",
  sources: [],
}

// Citation markers like 【1†L1-L3】 are not shown to the user.
export const stripCitations = (s: string) =>
  s.replace(/【[^】]*】/g, '').replace(/[ \t]+([.,;:])/g, '$1')

export async function askQuestion(question: string, signal: AbortSignal): Promise<string> {
  if (!API_URL) {
    await new Promise<void>((resolve, reject) => {
      const t = setTimeout(resolve, 1400)
      signal.addEventListener('abort', () => {
        clearTimeout(t)
        reject(new DOMException('Aborted', 'AbortError'))
      })
    })
    return stripCitations(MOCK.answer)
  }
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ question, "top_k": 4 }), // adjust to the backend's request shape
    signal,
  })
  if (!res.ok) throw new Error(`Request failed (${res.status})`)
  const data = (await res.json()) as ChatResponse
  return stripCitations(data.answer ?? '')
}
