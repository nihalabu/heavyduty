import Image from 'next/image'

import heropic1 from '../../public/hero1.jpg'

export default function HeroSection() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh', overflow: 'hidden' }}>
      <Image
        src={heropic1}
        alt="Construction site background"
        fill
        priority
        style={{ objectFit: 'cover', objectPosition: 'center' }}
        sizes="100vw"
      />
      <div 
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        overflow: 'hidden'
      }}
    >
      {/* Background overlay for text contrast */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '100%', height: '100%',
        background: 'rgba(0,0,0,0.45)',
        zIndex: 1
      }} />

      {/* Hero text section */}
      <div 
        style={{
          position: 'relative',
          zIndex: 2,
          textAlign: 'left',
          maxWidth: '800px',
        }}
      >
        <h1 
          style={{
            fontSize: '3.5rem',
            fontWeight: 700,
            lineHeight: '1.1',
            marginBottom: '12px'
          }}
        >
          Heavy Equipment<br />Rental Made <span style={{ color: '#FFA500' }}>Simple</span>
        </h1>
        <p 
          style={{
            fontSize: '1.25rem',
            marginBottom: '24px'
          }}
        >
          Connect with verified equipment owners. Book JCBs, cranes, bulldozers, and excavators instantly for your construction projects.
        </p>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          <button 
            style={{
              background: '#FFA500',
              color: '#212121',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: '8px',
              padding: '14px 35px',
              cursor: 'pointer'
            }}
          >
            Find Equipment
          </button>
          <button 
            style={{
              background: '#222f3e',
              color: '#fff',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: 600,
              borderRadius: '8px',
              padding: '14px 35px',
              cursor: 'pointer'
            }}
          >
            List Your Vehicle
          </button>
        </div>
      </div>
    </div>
    </div>
  )
}
