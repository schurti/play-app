import { EMOJI_IMAGES } from './emojiImages'

const BASE = `${import.meta.env.BASE_URL}img/emoji/`

/** Adresse des illustrierten Bilds (Fluent Emoji 3D) für ein Emoji, sonst `null`. */
export function artUrl(emoji: string): string | null {
  const slug = EMOJI_IMAGES[emoji.replace(/️/g, '')]
  return slug ? `${BASE}${slug}.webp` : null
}
