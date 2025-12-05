// components/Navbar.js
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { auth } from '../lib/firebase/config'

export default function Navbar() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  return (
    <nav style={{ 
      backgroundColor: '#212121', 
      padding: '1rem 2rem', 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center' 
    }}>
      <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#fff' }}>
        <Link href="/" style={{ textDecoration: 'none', color: '#FFA500' }}>
          HeavyDutyHub
        </Link>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Link href="/" style={{ marginRight: '1.5rem', color: '#FFA500', textDecoration: 'none' }}>
          Home
        </Link>
        <Link href="/vehicles" style={{ marginRight: '1.5rem', color: '#FFA500', textDecoration: 'none' }}>
          Vehicles
        </Link>
        
        {!loading && (
          <Link href="/auth" style={{ 
            marginRight: '1.5rem', 
            color: '#FFA500', 
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            {user ? (
              <>
                <span style={{ 
                  width: '32px', 
                  height: '32px', 
                  borderRadius: '50%', 
                  background: '#FFA500', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  color: '#212121',
                  fontWeight: 'bold',
                  fontSize: '0.9rem'
                }}>
                  {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                </span>
                Profile
              </>
            ) : (
              'Login/Register'
            )}
          </Link>
        )}
      </div>
    </nav>
  )
}