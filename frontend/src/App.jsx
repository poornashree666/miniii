import React, { useEffect, useRef, useState } from 'react'

const API = 'http://localhost:8080/api'

const words = {
  'en-IN': {
    title: 'Voice-First UPI Guide',
    subtitle: 'Simple spoken guidance for safer digital-payment learning',
    language: 'Language',
    recipient: 'Recipient name',
    amount: 'Amount (₹)',
    listen: '🎙 Start speaking',
    listening: 'Listening…',
    stop: 'Stop listening',
    review: 'Review payment',
    confirm: 'Confirm demo transaction',
    cancel: 'Cancel',
    history: 'Recent demo history',
    noHistory: 'No demo transactions yet.',
    note: 'Practice mode only — no real money will be transferred.',
    how: 'Try saying: “Pay 250 to Ramesh”',
    safety: 'Safety reminder',
    safetyText: 'Never speak or enter your UPI PIN, OTP, password, or banking credentials here.',
    reviewText: (name, amount) =>
      `Please check. Recipient: ${name}. Amount: ${amount} rupees. This is only a demo.`,
    success: 'Demo transaction saved. No money was transferred.',
    missing: 'Please enter a recipient name and a valid amount greater than zero.',
    micUnavailable: 'Speech recognition is not available in this browser.',
    unclear: 'I could not understand that. Please try again.',
    recipientLabel: 'Paying to',
    amountLabel: 'Amount',
    demo: 'SIMULATED',
    connection: 'Backend connection',
    connected: 'Connected',
    disconnected: 'Not connected',
    testVoice: 'Hello! Welcome to Voice First UPI Guide.',
    listeningMessage: 'Listening. Please speak now.',
    microphoneDenied: 'Microphone permission denied. Please allow microphone access.',
    networkError: 'Speech recognition network error. Check your internet connection.',
    noSpeech: 'No speech detected. Please try again.',
    or: 'OR',
    date: 'Date',
    status: 'Status',
    step1: 'Speak or enter details',
    step2: 'Check before confirming',
    simulated: 'SIMULATED — no real payment',
    footer: 'Voice-First UPI Guide · Mini Project Prototype · No real UPI transactions'
  },

  'kn-IN': {
    title: 'ಹಿರಿಯರಿಗಾಗಿ ಧ್ವನಿ ಆಧಾರಿತ UPI ಮಾರ್ಗದರ್ಶಿ',
    subtitle: 'ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಕಲಿಯಲು ಸರಳ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ',
    language: 'ಭಾಷೆ',
    recipient: 'ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು',
    amount: 'ಮೊತ್ತ (₹)',
    listen: '🎙 ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ',
    listening: 'ಕೇಳಲಾಗುತ್ತಿದೆ…',
    stop: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    review: 'ಪಾವತಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    confirm: 'ಡೆಮೊ ವ್ಯವಹಾರವನ್ನು ದೃಢೀಕರಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    history: 'ಇತ್ತೀಚಿನ ಡೆಮೊ ಇತಿಹಾಸ',
    noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ಡೆಮೊ ವ್ಯವಹಾರಗಳಿಲ್ಲ.',
    note: 'ಅಭ್ಯಾಸ ಮಾತ್ರ — ನಿಜವಾದ ಹಣ ವರ್ಗಾವಣೆಯಾಗುವುದಿಲ್ಲ.',
    how: 'ಹೀಗೆ ಹೇಳಿ: “250 ರೂಪಾಯಿ ರಮೇಶ್ ಅವರಿಗೆ ಪಾವತಿಸಿ”',
    safety: 'ಸುರಕ್ಷತಾ ಸೂಚನೆ',
    safetyText: 'ನಿಮ್ಮ UPI PIN, OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
    reviewText: (name, amount) =>
      `ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ. ಸ್ವೀಕರಿಸುವವರು ${name}. ಮೊತ್ತ ${amount} ರೂಪಾಯಿ. ಇದು ಡೆಮೊ ಮಾತ್ರ.`,
    success: 'ಡೆಮೊ ವ್ಯವಹಾರವನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಹಣ ವರ್ಗಾವಣೆಯಾಗಿಲ್ಲ.',
    missing: 'ದಯವಿಟ್ಟು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.',
    micUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ.',
    unclear: 'ನಿಮ್ಮ ಮಾತು ಅರ್ಥವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    recipientLabel: 'ಸ್ವೀಕರಿಸುವವರು',
    amountLabel: 'ಮೊತ್ತ',
    demo: 'ಡೆಮೊ',
    connection: 'ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ',
    connected: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
    disconnected: 'ಸಂಪರ್ಕವಿಲ್ಲ',
    testVoice: 'ನಮಸ್ಕಾರ! ವಾಯ್ಸ್ ಫಸ್ಟ್ UPI ಮಾರ್ಗದರ್ಶಿಗೆ ಸ್ವಾಗತ.',
    listeningMessage: 'ಕೇಳಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಮಾತನಾಡಿ.',
    microphoneDenied: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಅನುಮತಿ ನೀಡಿ.',
    networkError: 'ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆಯಲ್ಲಿ ನೆಟ್‌ವರ್ಕ್ ಸಮಸ್ಯೆ ಇದೆ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.',
    noSpeech: 'ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    or: 'ಅಥವಾ',
    date: 'ದಿನಾಂಕ',
    status: 'ಸ್ಥಿತಿ',
    step1: 'ಮಾತನಾಡಿ ಅಥವಾ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
    step2: 'ದೃಢೀಕರಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
    simulated: 'ಡೆಮೊ — ನಿಜವಾದ ಪಾವತಿ ಇಲ್ಲ',
    footer: 'ವಾಯ್ಸ್ ಫಸ್ಟ್ UPI ಮಾರ್ಗದರ್ಶಿ · ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್ · ನಿಜವಾದ UPI ವ್ಯವಹಾರಗಳಿಲ್ಲ'
  }
}

export default function App() {
  const [lang, setLang] = useState('en-IN')
  const t = words[lang]

  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [pending, setPending] = useState(false)
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('')
  const [listening, setListening] = useState(false)
  const [connected, setConnected] = useState(false)

  const recognition = useRef(null)

  // Text to speech
  function speak(text) {
    if (!('speechSynthesis' in window)) {
      setMessage(t.micUnavailable)
      return
    }

    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)

    utterance.lang = lang
    utterance.rate = 0.85
    utterance.volume = 1

    const voices = window.speechSynthesis.getVoices()

    const selectedVoice = voices.find(voice =>
      voice.lang.toLowerCase().startsWith(
        lang === 'kn-IN' ? 'kn' : 'en-in'
      )
    )

    if (selectedVoice) {
      utterance.voice = selectedVoice
    }

    window.speechSynthesis.speak(utterance)
  }

  // Load transaction history
  async function loadHistory() {
    try {
      const response = await fetch(`${API}/transactions`)

      if (!response.ok) {
        throw new Error('Could not load history')
      }

      const data = await response.json()

      setHistory(data)
      setConnected(true)
    } catch (error) {
      setConnected(false)
      console.error('Backend connection error:', error)
    }
  }

  useEffect(() => {
    loadHistory()

    return () => {
      window.speechSynthesis?.cancel()
      recognition.current?.stop()
    }
  }, [])

  // Process English and Kannada commands
  function parseCommand(text) {
    const normalizedText = text.trim()

    let spokenAmount = ''
    let spokenRecipient = ''

    if (lang === 'en-IN') {
      const match = normalizedText.match(
        /(?:pay|send)\s+(?:rupees?\s*)?(\d+(?:\.\d{1,2})?)\s+(?:to\s+)?(.+)/i
      )

      if (match) {
        spokenAmount = match[1]
        spokenRecipient = match[2]
          .replace(/[.,!?]+$/, '')
          .trim()
      }
    } else {
      // Kannada: examples:
      // 250 ರೂಪಾಯಿ ರಮೇಶ್ ಅವರಿಗೆ ಪಾವತಿಸಿ
      // 250 ರಮೇಶ್ ಅವರಿಗೆ

      const match = normalizedText.match(
        /(\d+(?:\.\d{1,2})?)\s*(?:ರೂಪಾಯಿ)?\s*(.+)/i
      )

      if (match) {
        spokenAmount = match[1]

        spokenRecipient = match[2]
          .replace(/(ಅವರಿಗೆ|ಗೆ|ಪಾವತಿಸಿ|ಕಳುಹಿಸಿ|ಕೊಡಿ|ನೀಡಿ)/g, '')
          .replace(/[.,!?]+$/, '')
          .trim()
      }
    }

    if (spokenAmount && spokenRecipient) {
      setAmount(spokenAmount)
      setRecipient(spokenRecipient)
      setPending(false)

      const resultMessage = t.reviewText(
        spokenRecipient,
        spokenAmount
      )

      setMessage(resultMessage)
      speak(resultMessage)
      return
    }

    // Show the actual recognised words for troubleshooting
    setMessage(
      lang === 'kn-IN'
        ? `ನೀವು ಹೇಳಿದ್ದು: ${normalizedText}. ದಯವಿಟ್ಟು ಮೊತ್ತ ಮತ್ತು ಹೆಸರನ್ನು ಪರಿಶೀಲಿಸಿ.`
        : `I heard: ${normalizedText}. Please try again.`
    )
  }

  // Start voice recognition
  function startListening() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition

    if (!SpeechRecognition) {
      setMessage(t.micUnavailable)
      return
    }

    window.speechSynthesis.cancel()

    const r = new SpeechRecognition()

    recognition.current = r

    r.lang = lang === 'kn-IN' ? 'kn-IN' : 'en-IN'
    r.continuous = false
    r.interimResults = false
    r.maxAlternatives = 1

    r.onstart = () => {
      setListening(true)
      setMessage(t.listeningMessage)
    }

    r.onresult = (event) => {
      let transcript = ''

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript
      }

      if (transcript.trim()) {
        parseCommand(transcript)
      }
    }

    r.onerror = (event) => {
      setListening(false)

      if (event.error === 'not-allowed' ||
          event.error === 'service-not-allowed') {
        setMessage(t.microphoneDenied)
      } else if (event.error === 'network') {
        setMessage(t.networkError)
      } else if (event.error === 'no-speech') {
        setMessage(t.noSpeech)
      } else {
        setMessage('Microphone error: ' + event.error)
      }

      console.error('Speech recognition error:', event.error)
    }

    r.onend = () => {
      setListening(false)
    }

    try {
      r.start()
    } catch (error) {
      setListening(false)
      setMessage('Could not start microphone: ' + error.message)
    }
  }

  // Review details
  function review() {
    const name = recipient.trim()
    const value = Number(amount)

    if (
      !name ||
      !Number.isFinite(value) ||
      value <= 0 ||
      value > 100000
    ) {
      setMessage(t.missing)
      speak(t.missing)
      setPending(false)
      return
    }

    setPending(true)

    const reviewMessage = t.reviewText(name, value)

    setMessage(reviewMessage)
    speak(reviewMessage)
  }

  // Save demo transaction
  async function confirmDemo() {
    if (!pending) return

    try {
      const response = await fetch(`${API}/transactions/demo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          recipient: recipient.trim(),
          amount: Number(amount),
          language: lang
        })
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(
          data.message || 'Could not save the demo transaction.'
        )
      }

      setMessage(t.success)
      speak(t.success)

      setPending(false)
      setRecipient('')
      setAmount('')

      await loadHistory()
    } catch (error) {
      setMessage(`Backend error: ${error.message}`)
    }
  }

  return (
    <main className="app">

      <header className="top">
        <div className="brandIcon" aria-hidden="true">
          🔊
        </div>

        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </header>

      <section className="languageRow">
        <label htmlFor="language">{t.language}</label>

        <select
          id="language"
          value={lang}
          onChange={(event) => {
            recognition.current?.stop()
            window.speechSynthesis.cancel()
            setListening(false)
            setLang(event.target.value)
            setMessage('')
            setPending(false)
          }}
        >
          <option value="en-IN">English</option>
          <option value="kn-IN">ಕನ್ನಡ</option>
        </select>

        <span className={`status ${connected ? 'online' : 'offline'}`}>
          {t.connection}: {connected ? t.connected : t.disconnected}
        </span>
      </section>

      <section className="notice">
        <strong>ⓘ {t.safety}:</strong> {t.safetyText}
        <br />
        <span>{t.note}</span>
      </section>

      <section className="card">

        <h2>1. {t.step1}</h2>

        <p className="hint">{t.how}</p>

        <button
          className="voiceButton"
          onClick={() => {
            if (listening) {
              recognition.current?.stop()
            } else {
              startListening()
            }
          }}
        >
          {listening ? t.stop : t.listen}
        </button>

        <button
          type="button"
          className="refresh"
          onClick={() => speak(t.testVoice)}
        >
          🔊 Test voice output
        </button>

        <div className="divider">
          <span>{t.or}</span>
        </div>

        <div className="formGrid">

          <label>
            {t.recipient}

            <input
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value)
                setPending(false)
              }}
              placeholder="e.g. Ramesh"
            />
          </label>

          <label>
            {t.amount}

            <input
              type="number"
              min="1"
              max="100000"
              step="0.01"
              value={amount}
              onChange={(event) => {
                setAmount(event.target.value)
                setPending(false)
              }}
              placeholder="e.g. 250"
            />
          </label>

        </div>

        <button className="primary" onClick={review}>
          {t.review}
        </button>

        {pending && (
          <div className="reviewBox">

            <h3>2. {t.step2}</h3>

            <p>
              <b>{t.recipientLabel}:</b> {recipient}
            </p>

            <p>
              <b>{t.amountLabel}:</b> ₹{Number(amount).toFixed(2)}
            </p>

            <p className="simulated">
              {t.simulated}
            </p>

            <button className="confirm" onClick={confirmDemo}>
              {t.confirm}
            </button>

            <button
              className="cancel"
              onClick={() => setPending(false)}
            >
              {t.cancel}
            </button>

          </div>
        )}

        {message && (
          <div className="message" role="status">
            {message}
          </div>
        )}

      </section>

      <section className="card history">

        <div className="historyHead">
          <h2>3. {t.history}</h2>

          <button className="refresh" onClick={loadHistory}>
            ↻ Refresh
          </button>
        </div>

        {history.length === 0 ? (
          <p>{t.noHistory}</p>
        ) : (

          <div className="tableWrap">
            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>{t.recipientLabel}</th>
                  <th>{t.amountLabel}</th>
                  <th>{t.status}</th>
                  <th>{t.date}</th>
                </tr>
              </thead>

              <tbody>
                {history.map((item) => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.recipient}</td>
                    <td>₹{Number(item.amount).toFixed(2)}</td>
                    <td>
                      <span className="tag">{t.demo}</span>
                    </td>
                    <td>
                      {new Date(item.createdAt).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}

      </section>

      <footer>
        {t.footer}
      </footer>

    </main>
  )
}