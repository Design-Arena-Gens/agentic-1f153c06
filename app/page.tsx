'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [todayVideo, setTodayVideo] = useState<any>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const savedEmail = localStorage.getItem('subscribedEmail')
    if (savedEmail) {
      setEmail(savedEmail)
      setSubscribed(true)
      fetchTodayVideo()
    }
  }, [])

  const fetchTodayVideo = async () => {
    try {
      const response = await fetch('/api/today-video')
      const data = await response.json()
      setTodayVideo(data)
    } catch (error) {
      console.error('Error fetching video:', error)
    }
  }

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })

      const data = await response.json()

      if (response.ok) {
        setSubscribed(true)
        localStorage.setItem('subscribedEmail', email)
        setMessage('Successfully subscribed! You\'ll receive daily ASMR videos at 1pm.')
        fetchTodayVideo()
      } else {
        setMessage(data.error || 'Subscription failed')
      }
    } catch (error) {
      setMessage('An error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleUnsubscribe = () => {
    localStorage.removeItem('subscribedEmail')
    setSubscribed(false)
    setEmail('')
    setTodayVideo(null)
    setMessage('Unsubscribed successfully')
  }

  return (
    <main style={styles.main}>
      <div style={styles.container}>
        <h1 style={styles.title}>🎧 Daily ASMR Agent</h1>
        <p style={styles.subtitle}>Get a satisfying ASMR video delivered every day at 1pm</p>

        {!subscribed ? (
          <form onSubmit={handleSubscribe} style={styles.form}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" disabled={loading} style={styles.button}>
              {loading ? 'Subscribing...' : 'Subscribe for Free'}
            </button>
          </form>
        ) : (
          <div style={styles.subscribedSection}>
            <p style={styles.successText}>✓ Subscribed: {email}</p>
            <button onClick={handleUnsubscribe} style={styles.unsubButton}>
              Unsubscribe
            </button>
          </div>
        )}

        {message && (
          <p style={styles.message}>{message}</p>
        )}

        {todayVideo && (
          <div style={styles.videoSection}>
            <h2 style={styles.videoTitle}>Today's ASMR Video</h2>
            <div style={styles.videoCard}>
              <h3 style={styles.videoName}>{todayVideo.title}</h3>
              <p style={styles.videoDesc}>{todayVideo.description}</p>
              <a
                href={todayVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.watchButton}
              >
                🎬 Watch Video
              </a>
            </div>
          </div>
        )}

        <div style={styles.infoBox}>
          <h3 style={styles.infoTitle}>How it works:</h3>
          <ul style={styles.infoList}>
            <li>Subscribe with your email (completely free)</li>
            <li>Receive a curated ASMR video every day at 1pm</li>
            <li>Short, satisfying content to help you relax</li>
            <li>Unsubscribe anytime</li>
          </ul>
        </div>
      </div>
    </main>
  )
}

const styles: { [key: string]: React.CSSProperties } = {
  main: {
    minHeight: '100vh',
    padding: '2rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    maxWidth: '600px',
    width: '100%',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderRadius: '20px',
    padding: '3rem',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '1rem',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: '1.1rem',
    marginBottom: '2rem',
    textAlign: 'center',
    opacity: 0.9,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  input: {
    padding: '1rem',
    fontSize: '1rem',
    borderRadius: '10px',
    border: 'none',
    outline: 'none',
  },
  button: {
    padding: '1rem',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    borderRadius: '10px',
    border: 'none',
    background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    color: 'white',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  subscribedSection: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  successText: {
    fontSize: '1.1rem',
    marginBottom: '1rem',
    color: '#4ade80',
    fontWeight: 'bold',
  },
  unsubButton: {
    padding: '0.5rem 1.5rem',
    fontSize: '0.9rem',
    borderRadius: '8px',
    border: 'none',
    background: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    cursor: 'pointer',
  },
  message: {
    textAlign: 'center',
    padding: '1rem',
    borderRadius: '10px',
    background: 'rgba(255, 255, 255, 0.2)',
    marginBottom: '1.5rem',
  },
  videoSection: {
    marginTop: '2rem',
  },
  videoTitle: {
    fontSize: '1.5rem',
    marginBottom: '1rem',
    textAlign: 'center',
  },
  videoCard: {
    background: 'rgba(255, 255, 255, 0.15)',
    padding: '1.5rem',
    borderRadius: '15px',
    marginBottom: '1.5rem',
  },
  videoName: {
    fontSize: '1.2rem',
    marginBottom: '0.5rem',
  },
  videoDesc: {
    opacity: 0.9,
    marginBottom: '1rem',
    lineHeight: '1.5',
  },
  watchButton: {
    display: 'inline-block',
    padding: '0.8rem 1.5rem',
    background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '8px',
    fontWeight: 'bold',
    transition: 'transform 0.2s',
  },
  infoBox: {
    background: 'rgba(255, 255, 255, 0.1)',
    padding: '1.5rem',
    borderRadius: '15px',
    marginTop: '2rem',
  },
  infoTitle: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
  },
  infoList: {
    listStyle: 'none',
    lineHeight: '2',
  },
}
