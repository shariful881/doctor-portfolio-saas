import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import Icon from '../components/Icon.jsx'

export default function NotFound({ text = 'এই পাতাটা পাওয়া যায়নি।' }) {
  return (
    <Layout>
      <section className="section">
        <div className="container nf">
          <span className="nf-code">৪০৪</span>
          <h1>দুঃখিত, পাতাটা পাওয়া গেল না</h1>
          <p className="muted">{text} ঠিকানাটা আরেকবার দেখে নিন।</p>
          <div className="hero-ctas center-row">
            <Link className="btn" to="/"><Icon name="home" size={18} />হোমে ফিরুন</Link>
            <Link className="btn ghost" to="/explore"><Icon name="search" size={18} />ডাক্তার খুঁজুন</Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
