// components/Footer.js
export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#212121', color: '#fff', padding: '1rem 2rem', textAlign: 'center' }}>
      <p>© {new Date().getFullYear()} HeavyDutyHub. All rights reserved.</p>
      <p>
        <a href="/privacy" style={{ color: '#ccc', textDecoration: 'underline', marginRight: '1rem' }}>Privacy Policy</a>
        <a href="/terms" style={{ color: '#ccc', textDecoration: 'underline' }}>Terms of Service</a>
      </p>
    </footer>
  )
}
