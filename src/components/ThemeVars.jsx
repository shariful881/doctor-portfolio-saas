import { THEMES } from '../config.js'

// সাইটের থিম অনুযায়ী CSS ভ্যারিয়েবল
export function themeStyle(key) {
  const t = THEMES[key] || THEMES.clean
  return { '--primary': t.primary, '--primary-soft': t.soft, '--hero': t.hero }
}
export const darkHero = (key) => key === 'navy'
