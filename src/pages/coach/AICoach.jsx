import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Loader2 } from 'lucide-react'

const suggestions = [
  'How can I lose belly fat?',
  'Suggest a 30-minute workout.',
  'What should I eat after exercise?',
  'How much protein do I need?',
  'How do I improve my sleep?',
  'Best exercises for beginners?',
]

const mockResponses = {
  default: "That's a great question! Based on your fitness profile, I recommend focusing on consistency over intensity. Start with 3-4 workouts per week, maintain a slight caloric deficit if your goal is weight loss, and ensure you're getting adequate protein (0.8-1g per pound of bodyweight). Would you like me to create a specific plan for you?",
  belly: "Spot reduction is a myth — you can't target belly fat specifically. The best approach is: 1) Create a caloric deficit through diet, 2) Include compound exercises like squats and deadlifts, 3) Add 2-3 cardio sessions per week, 4) Reduce stress and improve sleep. Consistency over 8-12 weeks will show results.",
  workout: "Here's a quick 30-minute full-body workout:\n• Warm-up: 5 min light cardio\n• Squats: 3×15\n• Push-ups: 3×12\n• Dumbbell rows: 3×12 each side\n• Lunges: 3×10 each leg\n• Plank: 3×45 seconds\n• Cool-down: 5 min stretching\nRest 45-60 seconds between sets.",
  protein: "Your daily protein needs depend on your goals:\n• Sedentary: 0.8g per kg bodyweight\n• Active/Fitness: 1.2-1.6g per kg\n• Muscle building: 1.6-2.2g per kg\nFor a 75kg person building muscle, that's 120-165g of protein daily. Good sources: chicken, eggs, fish, Greek yogurt, legumes.",
  eat: "Post-workout nutrition is crucial! Within 30-60 minutes after exercise:\n• Protein: 20-40g to repair muscle (chicken, eggs, protein shake)\n• Carbs: 30-60g to replenish glycogen (rice, banana, oats)\n• Hydration: 500ml+ water\nA simple option: protein shake + banana, or chicken rice bowl.",
}

function getResponse(msg) {
  const lower = msg.toLowerCase()
  if (lower.includes('belly') || lower.includes('fat')) return mockResponses.belly
  if (lower.includes('30') || lower.includes('workout') || lower.includes('suggest')) return mockResponses.workout
  if (lower.includes('protein')) return mockResponses.protein
  if (lower.includes('eat') || lower.includes('after') || lower.includes('food')) return mockResponses.eat
  return mockResponses.default
}

export default function AICoach() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: "Hi! I'm your AI Fitness Coach 💪 I'm here to help you with workouts, nutrition, and achieving your fitness goals. What would you like to know?" }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const send = async (text) => {
    const msg = text || input.trim()
    if (!msg) return
    setInput('')
    setMessages(p => [...p, { role: 'user', text: msg }])
    setLoading(true)
    // Replace with: const res = await api.post('/ai/chat', { message: msg })
    await new Promise(r => setTimeout(r, 1200))
    setMessages(p => [...p, { role: 'assistant', text: getResponse(msg) }])
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">AI Fitness Coach</h1>
        <p className="text-slate-400 text-sm mt-1">Ask anything about fitness, nutrition, and wellness</p>
      </div>

      {/* Suggestions */}
      <div className="flex gap-2 flex-wrap mb-4">
        {suggestions.map((s, i) => (
          <button key={i} onClick={() => send(s)}
            className="text-xs bg-dark-card border border-dark-border text-slate-300 hover:border-primary hover:text-primary px-3 py-1.5 rounded-full transition-colors">
            {s}
          </button>
        ))}
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0
              ${msg.role === 'assistant' ? 'bg-primary' : 'bg-dark-border'}`}>
              {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line
              ${msg.role === 'assistant' ? 'bg-dark-card border border-dark-border text-slate-200' : 'bg-primary text-white'}`}>
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div className="bg-dark-card border border-dark-border rounded-2xl px-4 py-3">
              <Loader2 size={16} className="animate-spin text-primary" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="flex gap-3">
        <input className="input flex-1" placeholder="Ask your AI coach anything..."
          value={input} onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()} />
        <button onClick={() => send()} disabled={!input.trim() || loading}
          className="btn-primary px-4 flex items-center gap-2">
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
