import React, { useEffect, useRef, useState } from 'react'

const API = 'http://localhost:8080/api'

// Change to true when you want login and registration back.
const LOGIN_ENABLED = false

const words = {
  'en-IN': {
    title: 'Voice-First UPI Guide',
    subtitle: 'Simple spoken guidance for safer digital-payment learning',
    language: 'Language',
    login: 'Login',
    register: 'Create Account',
    username: 'Username',
    email: 'Email Address',
    password: 'Password',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    logout: 'Logout',
    loginHint: 'Login to continue to your dashboard.',
    registerHint: 'Create an account to use the application.',
    recipient: 'Recipient name',
    amount: 'Amount (₹)',
    listen: '🎙 Start speaking',
    stop: 'Stop listening',
    review: 'Review payment',
    confirm: 'Confirm demo transaction',
    cancel: 'Cancel',
    history: 'Recent demo history',
    noHistory: 'No demo transactions yet.',
    note: 'Practice mode only — no real money will be transferred.',
    how: 'Try saying: "Pay 250 to Ramesh"',
    safety: 'Safety reminder',
    safetyText: 'Never enter your UPI PIN, OTP or banking credentials here.',
    reviewText: (name, amount) =>
      `Please check. Recipient: ${name}. Amount: ${amount} rupees. This is only a demo.`,
    success: 'Demo transaction saved. No money was transferred.',
    missing: 'Enter a recipient name and a valid amount greater than zero.',
    micUnavailable: 'Speech recognition is not available in this browser.',
    connected: 'Connected',
    disconnected: 'Not connected',
    connection: 'Backend connection',
    listeningMessage: 'Listening. Please speak now.',
    microphoneDenied: 'Microphone permission denied. Please allow access.',
    networkError: 'Speech recognition network error. Check your internet.',
    noSpeech: 'No speech detected. Please try again.',
    or: 'OR',
    date: 'Date',
    status: 'Status',
    recipientLabel: 'Paying to',
    amountLabel: 'Amount',
    step1: 'Speak or enter details',
    step2: 'Check before confirming',
    simulated: 'SIMULATED — no real payment',
    footer: 'Voice-First UPI Guide · Mini Project Prototype · No real UPI transactions'
  },

  'kn-IN': {
    title: 'ಹಿರಿಯರಿಗಾಗಿ ಧ್ವನಿ ಆಧಾರಿತ UPI ಮಾರ್ಗದರ್ಶಿ',
    subtitle: 'ಡಿಜಿಟಲ್ ಪಾವತಿಗಳನ್ನು ಕಲಿಯಲು ಸರಳ ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ',
    language: 'ಭಾಷೆ',
    login: 'ಲಾಗಿನ್',
    register: 'ಖಾತೆ ರಚಿಸಿ',
    username: 'ಬಳಕೆದಾರ ಹೆಸರು',
    email: 'ಇಮೇಲ್ ವಿಳಾಸ',
    password: 'ಪಾಸ್‌ವರ್ಡ್',
    noAccount: 'ಖಾತೆ ಇಲ್ಲವೇ?',
    haveAccount: 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
    logout: 'ಲಾಗ್ ಔಟ್',
    loginHint: 'ಮುಂದುವರಿಯಲು ಲಾಗಿನ್ ಮಾಡಿ.',
    registerHint: 'ಅಪ್ಲಿಕೇಶನ್ ಬಳಸಲು ಖಾತೆ ರಚಿಸಿ.',
    recipient: 'ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು',
    amount: 'ಮೊತ್ತ (₹)',
    listen: '🎙 ಮಾತನಾಡಲು ಪ್ರಾರಂಭಿಸಿ',
    stop: 'ಕೇಳುವುದನ್ನು ನಿಲ್ಲಿಸಿ',
    review: 'ಪಾವತಿ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ',
    confirm: 'ಡೆಮೊ ವ್ಯವಹಾರವನ್ನು ದೃಢೀಕರಿಸಿ',
    cancel: 'ರದ್ದುಮಾಡಿ',
    history: 'ಇತ್ತೀಚಿನ ಡೆಮೊ ಇತಿಹಾಸ',
    noHistory: 'ಇನ್ನೂ ಯಾವುದೇ ಡೆಮೊ ವ್ಯವಹಾರಗಳಿಲ್ಲ.',
    note: 'ಅಭ್ಯಾಸ ಮಾತ್ರ — ನಿಜವಾದ ಹಣ ವರ್ಗಾವಣೆಯಾಗುವುದಿಲ್ಲ.',
    how: 'ಹೀಗೆ ಹೇಳಿ: "250 ರೂಪಾಯಿ ರಮೇಶ್ ಅವರಿಗೆ ಪಾವತಿಸಿ"',
    safety: 'ಸುರಕ್ಷತಾ ಸೂಚನೆ',
    safetyText: 'ನಿಮ್ಮ UPI PIN, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ನಮೂದಿಸಬೇಡಿ.',
    reviewText: (name, amount) =>
      `ದಯವಿಟ್ಟು ಪರಿಶೀಲಿಸಿ. ಸ್ವೀಕರಿಸುವವರು ${name}. ಮೊತ್ತ ${amount} ರೂಪಾಯಿ. ಇದು ಡೆಮೊ ಮಾತ್ರ.`,
    success: 'ಡೆಮೊ ವ್ಯವಹಾರವನ್ನು ಉಳಿಸಲಾಗಿದೆ. ಯಾವುದೇ ಹಣ ವರ್ಗಾವಣೆಯಾಗಿಲ್ಲ.',
    missing: 'ದಯವಿಟ್ಟು ಸ್ವೀಕರಿಸುವವರ ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ಮೊತ್ತವನ್ನು ನಮೂದಿಸಿ.',
    micUnavailable: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಗುರುತಿಸುವಿಕೆ ಲಭ್ಯವಿಲ್ಲ.',
    connected: 'ಸಂಪರ್ಕಗೊಂಡಿದೆ',
    disconnected: 'ಸಂಪರ್ಕವಿಲ್ಲ',
    connection: 'ಬ್ಯಾಕೆಂಡ್ ಸಂಪರ್ಕ',
    listeningMessage: 'ಕೇಳಲಾಗುತ್ತಿದೆ. ದಯವಿಟ್ಟು ಮಾತನಾಡಿ.',
    microphoneDenied: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನೀಡಿ.',
    networkError: 'ನೆಟ್‌ವರ್ಕ್ ಸಮಸ್ಯೆ ಇದೆ. ಇಂಟರ್ನೆಟ್ ಪರಿಶೀಲಿಸಿ.',
    noSpeech: 'ಯಾವುದೇ ಧ್ವನಿ ಕೇಳಿಸಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    or: 'ಅಥವಾ',
    date: 'ದಿನಾಂಕ',
    status: 'ಸ್ಥಿತಿ',
    recipientLabel: 'ಸ್ವೀಕರಿಸುವವರು',
    amountLabel: 'ಮೊತ್ತ',
    step1: 'ಮಾತನಾಡಿ ಅಥವಾ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ',
    step2: 'ದೃಢೀಕರಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ',
    simulated: 'ಡೆಮೊ — ನಿಜವಾದ ಪಾವತಿ ಇಲ್ಲ',
    footer: 'ವಾಯ್ಸ್ ಫಸ್ಟ್ UPI ಮಾರ್ಗದರ್ಶಿ · ಮಿನಿ ಪ್ರಾಜೆಕ್ಟ್'
  }
}

export default function App() {
  const [lang, setLang] = useState('en-IN')
  const t = words[lang]

  // Login state (preserved for later)
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem('voiceUpiUser') || 'null')
    } catch {
      return null
    }
  })

  const [authMode, setAuthMode] = useState('login')
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [authBusy, setAuthBusy] = useState(false)

  // Dashboard state
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [pending, setPending] = useState(false)
  const [history, setHistory] = useState([])
  const [message, setMessage] = useState('')
  const [listening, setListening] = useState(false)
  const [connected, setConnected] = useState(false)

  const recognition = useRef(null)

  // LOGIN AND REGISTRATION (preserved for later)
  async function submitAuth(event) {
    event.preventDefault()
    setAuthBusy(true)
    setAuthMessage('')

    try {
      const endpoint =
        authMode === 'login' ? '/auth/login' : '/auth/register'

      const payload =
        authMode === 'login'
          ? { username: username.trim(), password }
          : {
              username: username.trim(),
              email: email.trim(),
              password
            }

      const response = await fetch(`${API}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
          data.message || data.error || 'Authentication failed'
        )
      }

      if (authMode === 'register') {
        setAuthMessage('Registration successful. Please login.')
        setAuthMode('login')
        setPassword('')
      } else {
        const loggedInUser = {
          userId: data.userId,
          username: data.username,
          email: data.email
        }

        sessionStorage.setItem(
          'voiceUpiUser',
          JSON.stringify(loggedInUser)
        )

        setUser(loggedInUser)
        setPassword('')
      }
    } catch (error) {
      setAuthMessage(error.message)
    } finally {
      setAuthBusy(false)
    }
  }

  // LOGOUT (preserved for later)
  function logout() {
    recognition.current?.stop()
    window.speechSynthesis?.cancel()

    sessionStorage.removeItem('voiceUpiUser')

    setUser(null)
    setRecipient('')
    setAmount('')
    setPending(false)
    setHistory([])
    setMessage('')
    setConnected(false)
    setPassword('')
  }

  // TEXT TO SPEECH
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

  // LOAD TRANSACTION HISTORY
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
      console.error(error)
    }
  }

  // Load history directly when login is disabled
  useEffect(() => {
    if (!LOGIN_ENABLED || user) {
      loadHistory()
    }

    return () => {
      window.speechSynthesis?.cancel()
      recognition.current?.stop()
    }
  }, [user])

  // PROCESS ENGLISH AND KANNADA VOICE COMMANDS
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
    } else {
      setMessage(
        `I heard: ${normalizedText}. Please try again.`
      )
    }
  }

  // START VOICE RECOGNITION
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

    r.lang = lang
    r.continuous = false
    r.interimResults = false
    r.maxAlternatives = 1

    r.onstart = () => {
      setListening(true)
      setMessage(t.listeningMessage)
    }

    r.onresult = event => {
      let transcript = ''

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        transcript += event.results[i][0].transcript
      }

      if (transcript.trim()) {
        parseCommand(transcript)
      }
    }

    r.onerror = event => {
      setListening(false)

      if (
        event.error === 'not-allowed' ||
        event.error === 'service-not-allowed'
      ) {
        setMessage(t.microphoneDenied)
      } else if (event.error === 'network') {
        setMessage(t.networkError)
      } else if (event.error === 'no-speech') {
        setMessage(t.noSpeech)
      } else {
        setMessage('Microphone error: ' + event.error)
      }
    }

    r.onend = () => {
      setListening(false)
    }

    try {
      r.start()
    } catch (error) {
      setListening(false)
      setMessage(error.message)
    }
  }

  // REVIEW PAYMENT DETAILS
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

  // SAVE DEMO TRANSACTION
  async function confirmDemo() {
    if (!pending) return

    try {
      const response = await fetch(
        `${API}/transactions/demo`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            recipient: recipient.trim(),
            amount: Number(amount),
            language: lang
          })
        }
      )

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        throw new Error(
          data.message || 'Could not save transaction'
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

  // LOGIN PAGE — AVAILABLE WHEN LOGIN_ENABLED IS TRUE
  if (LOGIN_ENABLED && !user) {
    return (
      <main className="app">

        <header className="top">
          <div className="brandIcon">🔊</div>

          <div>
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
          </div>
        </header>

        <section className="languageRow">
          <label htmlFor="authLanguage">
            {t.language}
          </label>

          <select
            id="authLanguage"
            value={lang}
            onChange={event => {
              setLang(event.target.value)
              setAuthMessage('')
            }}
          >
            <option value="en-IN">English</option>
            <option value="kn-IN">ಕನ್ನಡ</option>
          </select>
        </section>

        <section className="card">

          <h2>
            {authMode === 'login' ? t.login : t.register}
          </h2>

          <p className="hint">
            {authMode === 'login'
              ? t.loginHint
              : t.registerHint}
          </p>

          <form onSubmit={submitAuth}>

            <label>
              {t.username}

              <input
                type="text"
                value={username}
                onChange={event =>
                  setUsername(event.target.value)
                }
                minLength="3"
                maxLength="50"
                autoComplete="username"
                placeholder="Enter username"
                required
              />
            </label>

            {authMode === 'register' && (
              <label>
                {t.email}

                <input
                  type="email"
                  value={email}
                  onChange={event =>
                    setEmail(event.target.value)
                  }
                  autoComplete="email"
                  placeholder="Enter email"
                  required
                />
              </label>
            )}

            <label>
              {t.password}

              <input
                type="password"
                value={password}
                onChange={event =>
                  setPassword(event.target.value)
                }
                minLength="8"
                maxLength="72"
                autoComplete={
                  authMode === 'login'
                    ? 'current-password'
                    : 'new-password'
                }
                placeholder="Enter password"
                required
              />
            </label>

            <button
              type="submit"
              className="primary"
              disabled={authBusy}
            >
              {authBusy
                ? 'Please wait...'
                : authMode === 'login'
                  ? t.login
                  : t.register}
            </button>

          </form>

          {authMessage && (
            <div className="message" role="status">
              {authMessage}
            </div>
          )}

          <p>
            {authMode === 'login'
              ? t.noAccount
              : t.haveAccount}

            {' '}

            <button
              type="button"
              className="refresh"
              onClick={() => {
                setAuthMode(
                  authMode === 'login'
                    ? 'register'
                    : 'login'
                )

                setAuthMessage('')
                setPassword('')
              }}
            >
              {authMode === 'login'
                ? t.register
                : t.login}
            </button>
          </p>

        </section>

        <section className="notice">
          <strong>{t.safety}:</strong> {t.safetyText}
          <br />
          {t.note}
        </section>

        <footer>{t.footer}</footer>

      </main>
    )
  }

  // ORIGINAL DASHBOARD
  return (
    <main className="app">

      <header className="top">

        <div className="brandIcon">🔊</div>

        <div>
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {LOGIN_ENABLED && user && (
          <div>
            <span>Welcome, {user.username}</span>

            <button
              className="refresh"
              onClick={logout}
            >
              {t.logout}
            </button>
          </div>
        )}

      </header>

      <section className="languageRow">

        <label htmlFor="language">
          {t.language}
        </label>

        <select
          id="language"
          value={lang}
          onChange={event => {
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
          {t.connection}:{' '}
          {connected ? t.connected : t.disconnected}
        </span>

      </section>

      <section className="notice">
        <strong>{t.safety}:</strong> {t.safetyText}
        <br />
        {t.note}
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
          className="refresh"
          onClick={() =>
            speak('Hello! Welcome to Voice First UPI Guide.')
          }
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
              onChange={event => {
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
              onChange={event => {
                setAmount(event.target.value)
                setPending(false)
              }}
              placeholder="e.g. 250"
            />
          </label>

        </div>

        <button
          className="primary"
          onClick={review}
        >
          {t.review}
        </button>

        {pending && (
          <div className="reviewBox">

            <h3>2. {t.step2}</h3>

            <p>
              <b>{t.recipientLabel}:</b> {recipient}
            </p>

            <p>
              <b>{t.amountLabel}:</b> ₹
              {Number(amount).toFixed(2)}
            </p>

            <p className="simulated">
              {t.simulated}
            </p>

            <button
              className="confirm"
              onClick={confirmDemo}
            >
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

          <button
            className="refresh"
            onClick={loadHistory}
          >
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
                {history.map(item => (
                  <tr key={item.id}>
                    <td>{item.id}</td>
                    <td>{item.recipient}</td>
                    <td>
                      ₹{Number(item.amount).toFixed(2)}
                    </td>
                    <td>
                      <span className="tag">
                        SIMULATED
                      </span>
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

      <footer>{t.footer}</footer>

    </main>
  )
}