/** Schlichte Linien-Symbole der Mal-Tafel (Farbe über `currentColor`). */
const PATHS = {
  undo: ['M9 14 4 9l5-5', 'M4 9h10.5a5.5 5.5 0 0 1 0 11H11'],
  trash: [
    'M4 7h16',
    'M9 7V4.5h6V7',
    'M6.5 7l1 13h9l1-13',
    'M10 11v5.5',
    'M14 11v5.5',
  ],
  share: ['M12 15V3.5', 'M7.5 8 12 3.5 16.5 8', 'M5 12.5V20h14v-7.5'],
  expand: ['M4 9V4h5', 'M20 9V4h-5', 'M4 15v5h5', 'M20 15v5h-5'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
} as const

export type IconName = keyof typeof PATHS

export default function Icon({ name }: { name: IconName }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  )
}
