import { initials } from '../utils.js'

export default function Avatar({ name, photo, size = 96, square }) {
  const cls = 'avatar' + (square ? ' sq' : '')
  if (photo) return <img className={cls} src={photo} alt={name} style={{ width: size, height: size }} loading="lazy" />
  return (
    <div className={cls + ' avatar-text'} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-hidden>
      {initials(name)}
    </div>
  )
}
