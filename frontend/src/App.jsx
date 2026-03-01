import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!email) {
      setMessage('Please enter an email address')
      return
    }

    setLoading(true)
    setMessage('')

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

    try {
      const response = await fetch(`${API_URL}/api/subscribe`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setMessage(`✓ Success! Email sent to ${email}`)
        setEmail('')
      } else {
        setMessage(`✗ Error: ${data.message || 'Failed to subscribe'}`)
      }
    } catch (error) {
      setMessage(`✗ Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <div className="form-wrapper">
        <h1>Email Subscription</h1>
        <p>Subscribe to receive our newsletter</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="email-input"
            />
            <button
              type="submit"
              disabled={loading}
              className="submit-btn"
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </div>
        </form>

        {message && (
          <div className={`message ${message.startsWith('✓') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
