// components/howitworks.js
export default function HowItWorks() {
  return (
    <section style={{
      background: '#fff',
      padding: '56px 0 32px 0',
      borderRadius: '10px',
      boxShadow: '0 4px 18px rgba(34,48,62,0.04)',
      margin: '40px 0'
    }}>
      <h2 style={{
        textAlign: "center",
        fontSize: "2.75rem",
        fontWeight: 700,
        marginBottom: "8px",
        color: "#222f3e"
      }}>
        How It Works
      </h2>
      <p style={{
        textAlign: 'center',
        fontSize: '1.25rem',
        color: '#748696',
        marginBottom: '50px'
      }}>
        Get started in three simple steps
      </p>
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '60px',
        flexWrap: 'wrap',
        alignItems: 'flex-start'
      }}>
        {/* STEP 1 */}
        <div style={{ textAlign: 'center', maxWidth: 280 }}>
          <div style={{
            margin: 'auto',
            marginBottom: '18px',
            position: 'relative',
            width: 96,
            height: 96,
            background: 'linear-gradient(180deg,#ffa600 70%,#ff8800 100%)',
            borderRadius: '50%',
            boxShadow: '0 0 35px #fff3d2'
          }}>
            {/* Magnifying glass SVG */}
            <svg style={{ width: 56, height: 56, margin: '20px', color: "#fff" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="7" strokeWidth="2"/>
              <line x1="16.5" y1="16.5" x2="21" y2="21" strokeWidth="2"/>
            </svg>
            <div style={{
              position: 'absolute',
              right: -22, top: 36,
              width: 36, height: 36,
              background: '#ffd600',
              color: '#222f3e',
              fontWeight: 700,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              boxShadow: '0 2px 10px #ffe'
            }}>1</div>
          </div>
          <h3 style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            marginBottom: "10px",
            color: "#222f3e"
          }}>Search & Compare</h3>
          <p style={{
            color: "#748696",
            fontSize: "1.1rem"
          }}>Browse through hundreds of verified heavy equipment listings in your area</p>
        </div>
        {/* STEP 2 */}
        <div style={{ textAlign: 'center', maxWidth: 280 }}>
          <div style={{
            margin: 'auto',
            marginBottom: '18px',
            position: 'relative',
            width: 96,
            height: 96,
            background: 'linear-gradient(180deg,#ffa600 70%,#ff8800 100%)',
            borderRadius: '50%',
            boxShadow: '0 0 35px #fff3d2'
          }}>
            {/* Calendar SVG */}
            <svg style={{ width: 56, height: 56, margin: '20px', color: "#fff" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <rect x="4" y="5" width="16" height="15" rx="2" strokeWidth="2"/>
              <line x1="16" y1="3" x2="16" y2="7" strokeWidth="2"/>
              <line x1="8" y1="3" x2="8" y2="7" strokeWidth="2"/>
            </svg>
            <div style={{
              position: 'absolute',
              right: -22, top: 36,
              width: 36, height: 36,
              background: '#ffd600',
              color: '#222f3e',
              fontWeight: 700,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              boxShadow: '0 2px 10px #ffe'
            }}>2</div>
          </div>
          <h3 style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            marginBottom: "10px",
            color: "#222f3e"
          }}>Book Instantly</h3>
          <p style={{
            color: "#748696",
            fontSize: "1.1rem"
          }}>Select your dates and reserve equipment with real-time availability</p>
        </div>
        {/* STEP 3 */}
        <div style={{ textAlign: 'center', maxWidth: 280 }}>
          <div style={{
            margin: 'auto',
            marginBottom: '18px',
            position: 'relative',
            width: 96,
            height: 96,
            background: 'linear-gradient(180deg,#ffa600 70%,#ff8800 100%)',
            borderRadius: '50%',
            boxShadow: '0 0 35px #fff3d2'
          }}>
            {/* Check mark SVG */}
            <svg style={{ width: 56, height: 56, margin: '20px', color: "#fff" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" strokeWidth="2"/>
              <polyline points="8 12 11 15 16 10" strokeWidth="2"/>
            </svg>
            <div style={{
              position: 'absolute',
              right: -22, top: 36,
              width: 36, height: 36,
              background: '#ffd600',
              color: '#222f3e',
              fontWeight: 700,
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.2rem',
              boxShadow: '0 2px 10px #ffe'
            }}>3</div>
          </div>
          <h3 style={{
            fontSize: "1.35rem",
            fontWeight: 700,
            marginBottom: "10px",
            color: "#222f3e"
          }}>Get to Work</h3>
          <p style={{
            color: "#748696",
            fontSize: "1.1rem"
          }}>Receive equipment on schedule and complete your project efficiently</p>
        </div>
      </div>
    </section>
  )
}
