import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import axios from 'axios'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY

// 🧠 Basic sentiment checker
function detectSentiment(text) {
  const lower = text.toLowerCase()
  if (lower.includes('sorry') || lower.includes('anxious') || lower.includes('sad') || lower.includes('depressed')) {
    return 'negative'
  } else if (lower.includes('great') || lower.includes('happy') || lower.includes('calm') || lower.includes('good')) {
    return 'positive'
  }
  return 'neutral'
}

app.post('/api/message', async (req, res) => {
  const userMessage = req.body.message?.trim() || ''
  if (!userMessage) {
    return res.status(400).json({ reply: 'Please send a message.' })
  }

  console.log('🟢 User:', userMessage)

  const messagesPayload = [
    {
      role: 'system',
      content: `
You are **Calmi**, a caring and empathetic mental-health assistant. Always respond in a supportive tone:
- Use **bold formatting** for key points (e.g. **Take a deep breath**).
- Include relevant emojis like 😊, 💖, 🌱, 🧘‍♀️.
- Keep answers concise, kind, and focused on emotional support.
Do NOT act as a general question-answering bot.
      `.trim()
    },
    { role: 'user', content: userMessage }
  ]

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3-8b-instruct',
        messages: messagesPayload
      },
      {
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5173', // ✅ required by OpenRouter
          'X-Title': 'Calmi Mental Health Bot'
        }
      }
    )

    const reply = response.data.choices[0].message.content
    const sentiment = detectSentiment(reply)

    console.log('🤖 Calmi:', reply)
    res.json({ reply, sentiment })
  } catch (err) {
    console.error('🔥 Calmi error:', err.response?.data || err.message)
    res.status(500).json({ reply: "Sorry, Calmi can't respond right now.", sentiment: 'negative' })
  }
})

app.listen(3000, () => console.log('✅ Backend running at http://localhost:3000'))
