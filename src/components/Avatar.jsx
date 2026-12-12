import { initials } from '../utils.js'

export default function Avatar({ name, photo, size = 96 }) {
  if (photo) return <img className="avatar" src={photo} alt={name} style={{ width: size, height: size }} />
  return (
    <div className="avatar avatar-text" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden>
      {initials(name)}
    </div>
  )
}
