// components/WhyChoose.js
export default function WhyChoose() {
  // Example card data
  const features = [
    {
      icon: (
        // Shield SVG
        <svg width="40" height="40" fill="none" stroke="#ffa600" strokeWidth="2.5" viewBox="0 0 24 24">
          <path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v1.5c0 7.4 7 9 7 9s7-1.6 7-9z"/>
        </svg>
      ),
      title: "Verified Owners",
      description: "All equipment owners are thoroughly verified for your safety."
    },
    {
      icon: (
        // Clock SVG
        <svg width="40" height="40" fill="none" stroke="#ffa600" strokeWidth="2.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2"/>
        </svg>
      ),
      title: "Review System",
      description: "Make informed decisions with comprehensive user reviews"
    },
    {
      icon: (
        // Dollar SVG
        <svg width="40" height="40" fill="none" stroke="#ffa600" strokeWidth="2.5" viewBox="0 0 24 24">
          <text x="6" y="28" fontSize="24" fill="#ffa600" fontWeight="bold">$</text>
        </svg>
      ),
      title: "Trusted Network",
      description: "Join thousands of trusted contractors and equipment owners"
    },
    {
      icon: (
        // Headphone SVG
        <svg width="40" height="40" fill="none" stroke="#ffa600" strokeWidth="2.5" viewBox="0 0 24 24">
          <rect x="4" y="9" width="16" height="8" rx="4"/>
          <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>
        </svg>
      ),
      title: "24/7 Support",
      description: "Our team is always here to help with any questions."
    }
  ]

  return (
    <section style={{
      background: "#f7fafc",
      padding: "60px 0"
    }}>
      <h2 style={{
        textAlign: "center",
        fontSize: "2.25rem",
        fontWeight: 700,
        marginBottom: "12px",
        color: "#222f3e"
      }}>Why Choose HeavyDutyHub</h2>
      <p style={{
        textAlign: "center",
        fontSize: "1.25rem",
        color: "#748696",
        marginBottom: "36px"
      }}>
        The most trusted platform for heavy equipment rental
      </p>
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "32px",
        justifyContent: "center",
        maxWidth: "860px",
        margin: "0 auto"
      }}>
        {features.map((feature, i) => (
          <div key={feature.title} style={{
            background: "#fff",
            borderRadius: "18px",
            boxShadow: "0 4px 20px rgba(34,48,62,0.08)",
            padding: "32px 24px",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            minHeight: "180px"
          }}>
            <div style={{ marginBottom: "12px" }}>
              {feature.icon}
            </div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "8px", color: "#222f3e"}}>
              {feature.title}
            </h3>
            <p style={{ fontSize: "1.1rem", color: "#748696" }}>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
