import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'

export default function NotFound({ text = 'এই পাতাটা পাওয়া যায়নি।' }) {
  return (
    <Layout>
      <section className="section center">
        <div className="container">
          <h1>দুঃখিত</h1>
          <p className="muted">{text}</p>
          <Link className="btn" to="/">হোমে ফিরুন</Link>
        </div>
      </section>
    </Layout>
  )
}
