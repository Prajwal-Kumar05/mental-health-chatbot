<template>
  <div
    class="h-screen w-screen flex flex-col items-center justify-between bg-cover bg-center bg-no-repeat p-4"
  >
    <!-- Chat Window -->
    <div class="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-6 w-full max-w-2xl h-[80vh] overflow-y-auto space-y-4">
      <div
        v-for="(msg, index) in messages"
        :key="index"
        class="flex"
        :class="msg.sender === 'user' ? 'justify-end' : 'justify-start'"
      >
        <div
          v-html="msg.text"
          :class="[
            'px-4 py-3 rounded-2xl shadow-md text-sm whitespace-pre-line max-w-[80%]',
            msg.sender === 'user'
              ? 'bg-blue-600 text-white rounded-br-none'
              : msg.sentiment === 'positive'
                ? 'bg-green-100 text-green-800 rounded-bl-none'
                : msg.sentiment === 'negative'
                  ? 'bg-red-100 text-red-800 rounded-bl-none'
                  : 'bg-yellow-100 text-yellow-800 rounded-bl-none'
          ]"
        ></div>
      </div>

      <!-- Typing Animation -->
      <div v-if="typing" class="text-sm text-gray-500 italic">Calmi is typing...</div>
    </div>

    <!-- Input Section -->
    <div class="flex w-full max-w-2xl mt-4 overflow-hidden rounded-2xl shadow-md backdrop-blur-md bg-white/30">
      <input
        v-model="input"
        @keyup.enter="sendMessage"
        class="flex-1 p-3 text-sm outline-none bg-transparent text-white placeholder-white/80"
        placeholder="How are you feeling today?"
      />
      <button
        @click="startListening"
        class="bg-white/40 text-white px-4 flex items-center justify-center hover:bg-white/60 transition"
        title="Speak"
      >
        🎤
      </button>
      <button
        @click="sendMessage"
        class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-sm font-semibold"
      >
        Send
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const input = ref('')
const messages = ref([
  {
    sender: 'bot',
    text: formatReply("Hi, I'm **Calmi** 😊\nHow are you feeling today?"),
    sentiment: 'positive'
  }
])
const typing = ref(false)

// 🎤 Voice input
function startListening() {
  if (!('webkitSpeechRecognition' in window)) {
    alert('Voice recognition not supported')
    return
  }

  const recognition = new webkitSpeechRecognition()
  recognition.lang = 'en-US'
  recognition.interimResults = false
  recognition.maxAlternatives = 1

  recognition.onresult = event => {
    input.value = event.results[0][0].transcript
  }

  recognition.onerror = event => {
    console.error('🎤 Speech error:', event.error)
  }

  recognition.start()
}

// 💬 Formatter for markdown-like replies
function formatReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>')
    .replace(/:\)|😊/g, '😊')
    .replace(/:\(/g, '😔')
    .replace(/<3/g, '❤️')
}

// 📤 Send message
async function sendMessage() {
  const trimmed = input.value.trim()
  if (!trimmed) return

  const userText = trimmed
  input.value = '' // clear input instantly
  messages.value.push({ sender: 'user', text: formatReply(userText) })

  typing.value = true

  try {
    const res = await fetch('http://localhost:3000/api/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: userText })
    })

    const data = await res.json()
    await new Promise(resolve => setTimeout(resolve, 500)) // typing delay
    messages.value.push({
      sender: 'bot',
      text: formatReply(data.reply),
      sentiment: data.sentiment || 'neutral'
    })
  } catch (err) {
    console.error('🔥 Fetch error:', err)
    messages.value.push({
      sender: 'bot',
      text: formatReply('**Oops!** Server error. Please try again later.'),
      sentiment: 'negative'
    })
  } finally {
    typing.value = false
  }
}
</script>
