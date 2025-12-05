import { useState, useEffect } from 'react'
import { auth } from '../../lib/firebase/config'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, updateProfile, updateEmail, updatePassword } from 'firebase/auth'

export default function AuthPage() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [mode, setMode] = useState('login') // 'login' or 'register'
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [authLoading, setAuthLoading] = useState(false)
  const [editMode, setEditMode] = useState(false)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser)
      if (currentUser) {
        setName(currentUser.displayName || '')
        setEmail(currentUser.email || '')
      }
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setAuthLoading(true)
    try {
      if (mode === 'register') {
        if (!name.trim()) {
          setError('Name is required.')
          setAuthLoading(false)
          return
        }
        const userCredential = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(userCredential.user, { displayName: name })
        setSuccess('Account created successfully!')
      } else {
        await signInWithEmailAndPassword(auth, email, password)
        setSuccess('Logged in successfully!')
      }
      // Clear form
      setEmail('')
      setPassword('')
      setName('')
    } catch (err) {
      console.log('Auth error:', err)
      if (mode === 'register' && err.code === "auth/email-already-in-use") {
        setError(
          <>
            Email is already registered.{" "}
            <span
              style={{ color: "#0070f3", textDecoration: "underline", cursor: "pointer" }}
              onClick={() => setMode('login')}
            >
              Log in?
            </span>
          </>
        )
      } else if (err.code === "auth/invalid-credential") {
        setError("Invalid email or password. Please try again.")
      } else if (err.code === "auth/invalid-email") {
        setError("Please enter a valid email address.")
      } else if (err.code === "auth/weak-password") {
        setError("Password should be at least 6 characters.")
      } else if (err.code === "auth/too-many-requests") {
        setError("Too many failed attempts. Please try again later.")
      } else {
        setError(err.message || "Authentication error. Please try again.")
      }
    }
    setAuthLoading(false)
  }

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      setEditMode(false)
      setError('')
      setSuccess('Signed out successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      setError('Error signing out. Please try again.')
    }
  }

  const handleUpdate = async () => {
    setError('')
    setSuccess('')
    setUpdating(true)

    try {
      if (name !== user.displayName) {
        await updateProfile(auth.currentUser, { displayName: name })
      }

      if (email !== user.email) {
        await updateEmail(auth.currentUser, email)
      }

      if (newPassword) {
        if (newPassword.length < 6) {
          throw new Error('Password should be at least 6 characters.')
        }
        await updatePassword(auth.currentUser, newPassword)
        setNewPassword('')
      }

      setSuccess('Profile updated successfully!')
      setEditMode(false)
      setUser(auth.currentUser)
    } catch (err) {
      console.error('Update error:', err)
      if (err.code === 'auth/requires-recent-login') {
        setError('For security, please sign out and sign in again to update your email or password.')
      } else if (err.code === 'auth/invalid-email') {
        setError('Please enter a valid email address.')
      } else if (err.code === 'auth/email-already-in-use') {
        setError('This email is already in use by another account.')
      } else {
        setError(err.message || 'Failed to update profile. Please try again.')
      }
    }
    setUpdating(false)
  }

  if (loading) {
    return (
      <main style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#ECECF9 0%,#fff 80%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ fontSize: '1.2rem', color: '#222f3e' }}>Loading...</div>
      </main>
    )
  }

  // Show Auth Form (Login/Register)
  if (!user) {
    return (
      <main style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#ECECF9 0%,#fff 80%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          background: '#fff',
          borderRadius: 16,
          boxShadow: '0 6px 32px rgba(34,48,62,0.12)',
          padding: '38px 28px',
          minWidth: 370,
          maxWidth: 430
        }}>
          <h1 style={{
            textAlign: 'center',
            marginBottom: 20,
            color: '#222f3e',
            fontWeight: 700,
            fontSize: '2rem'
          }}>
            {mode === 'login' ? 'Sign In' : 'Register'} to HeavyDutyHub
          </h1>
          
          {error && (
            <div style={{
              color: '#c42020',
              background: '#fae4e4',
              border: '1px solid #c42020',
              padding: '9px 13px',
              borderRadius: 5,
              marginBottom: 14,
              textAlign: 'center',
              fontWeight: 600
            }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{
              color: '#0e7c0e',
              background: '#e4f7e4',
              border: '1px solid #0e7c0e',
              padding: '9px 13px',
              borderRadius: 5,
              marginBottom: 14,
              textAlign: 'center',
              fontWeight: 600
            }}>
              {success}
            </div>
          )}

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {mode === 'register' && (
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Your Name"
                disabled={authLoading}
                style={{
                  padding: '12px',
                  fontSize: '1rem',
                  borderRadius: 8,
                  border: '1.5px solid #e4e7ef',
                  background: '#f6f7fa',
                  outlineColor: '#ffa600'
                }}
              />
            )}
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Email"
              disabled={authLoading}
              style={{
                padding: '12px',
                fontSize: '1rem',
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                background: '#f6f7fa',
                outlineColor: '#ffa600'
              }}
            />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Password (min 6 chars)"
              disabled={authLoading}
              style={{
                padding: '12px',
                fontSize: '1rem',
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                background: '#f6f7fa',
                outlineColor: '#ffa600'
              }}
            />
            <button
              onClick={handleAuthSubmit}
              disabled={authLoading}
              style={{
                padding: '13px 0',
                background: authLoading ? '#ccc' : '#ffa600',
                color: '#222f3e',
                fontSize: '1.08rem',
                fontWeight: 600,
                borderRadius: 8,
                border: 'none',
                cursor: authLoading ? 'not-allowed' : 'pointer'
              }}
            >
              {authLoading ? (mode === 'register' ? 'Registering...' : 'Logging in...') : mode === 'register' ? 'Register' : 'Log In'}
            </button>
          </div>

          <div style={{ textAlign: 'center', marginTop: 14, fontSize: '1rem' }}>
            {mode === 'login' ? (
              <>
                Don't have an account?{' '}
                <span
                  style={{ color: '#0070f3', cursor: 'pointer', textDecoration: 'underline' }}
                  onClick={() => {
                    setMode('register')
                    setError('')
                    setSuccess('')
                  }}
                >
                  Register
                </span>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <span
                  style={{ color: '#0070f3', cursor: 'pointer', textDecoration: 'underline' }}
                  onClick={() => {
                    setMode('login')
                    setError('')
                    setSuccess('')
                  }}
                >
                  Sign In
                </span>
              </>
            )}
          </div>
        </div>
      </main>
    )
  }

  // Show Profile Page
  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg,#ECECF9 0%,#fff 80%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 20
    }}>
      <div style={{
        background: '#fff',
        borderRadius: 16,
        boxShadow: '0 6px 32px rgba(34,48,62,0.12)',
        padding: '38px 28px',
        minWidth: 370,
        maxWidth: 500,
        width: '100%'
      }}>
        <h1 style={{
          textAlign: 'center',
          marginBottom: 24,
          color: '#222f3e',
          fontWeight: 700,
          fontSize: '2rem'
        }}>
          Profile
        </h1>

        {error && (
          <div style={{
            color: '#c42020',
            background: '#fae4e4',
            border: '1px solid #c42020',
            padding: '9px 13px',
            borderRadius: 5,
            marginBottom: 14,
            textAlign: 'center',
            fontWeight: 600
          }}>
            {error}
          </div>
        )}

        {success && (
          <div style={{
            color: '#0e7c0e',
            background: '#e4f7e4',
            border: '1px solid #0e7c0e',
            padding: '9px 13px',
            borderRadius: 5,
            marginBottom: 14,
            textAlign: 'center',
            fontWeight: 600
          }}>
            {success}
          </div>
        )}

        {!editMode ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <div style={{
              padding: '16px',
              background: '#f6f7fa',
              borderRadius: 8,
              border: '1.5px solid #e4e7ef'
            }}>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600 }}>Name</label>
                <div style={{ fontSize: '1.1rem', color: '#222f3e', marginTop: 4 }}>
                  {user?.displayName || 'Not set'}
                </div>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600 }}>Email</label>
                <div style={{ fontSize: '1.1rem', color: '#222f3e', marginTop: 4 }}>
                  {user?.email}
                </div>
              </div>
              <div>
                <label style={{ fontSize: '0.85rem', color: '#666', fontWeight: 600 }}>Member Since</label>
                <div style={{ fontSize: '1.1rem', color: '#222f3e', marginTop: 4 }}>
                  {user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}
                </div>
              </div>
            </div>

            <button
              onClick={() => setEditMode(true)}
              style={{
                padding: '13px 0',
                background: '#ffa600',
                color: '#222f3e',
                fontSize: '1.08rem',
                fontWeight: 600,
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Edit Profile
            </button>

            <button
              onClick={handleSignOut}
              style={{
                padding: '13px 0',
                background: '#fff',
                color: '#c42020',
                fontSize: '1.08rem',
                fontWeight: 600,
                borderRadius: 8,
                border: '1.5px solid #c42020',
                cursor: 'pointer'
              }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your Name"
              disabled={updating}
              style={{
                padding: '12px',
                fontSize: '1rem',
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                background: '#f6f7fa',
                outlineColor: '#ffa600'
              }}
            />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Email"
              disabled={updating}
              style={{
                padding: '12px',
                fontSize: '1rem',
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                background: '#f6f7fa',
                outlineColor: '#ffa600'
              }}
            />
            <input
              type="password"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
              placeholder="New Password (optional, min 6 chars)"
              disabled={updating}
              style={{
                padding: '12px',
                fontSize: '1rem',
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                background: '#f6f7fa',
                outlineColor: '#ffa600'
              }}
            />

            <button
              onClick={handleUpdate}
              disabled={updating}
              style={{
                padding: '13px 0',
                background: updating ? '#ccc' : '#ffa600',
                color: '#222f3e',
                fontSize: '1.08rem',
                fontWeight: 600,
                borderRadius: 8,
                border: 'none',
                cursor: updating ? 'not-allowed' : 'pointer'
              }}
            >
              {updating ? 'Updating...' : 'Save Changes'}
            </button>

            <button
              onClick={() => {
                setEditMode(false)
                setName(user?.displayName || '')
                setEmail(user?.email || '')
                setNewPassword('')
                setError('')
                setSuccess('')
              }}
              disabled={updating}
              style={{
                padding: '13px 0',
                background: '#fff',
                color: '#666',
                fontSize: '1.08rem',
                fontWeight: 600,
                borderRadius: 8,
                border: '1.5px solid #e4e7ef',
                cursor: updating ? 'not-allowed' : 'pointer'
              }}
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </main>
  )
}