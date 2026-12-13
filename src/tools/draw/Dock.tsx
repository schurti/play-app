import d from './draw.module.css'
import Icon from './icons'
import { PICTURES } from './pages'
import { COLORS, SIZES } from './palette'

interface Props {
  col: string
  onColor(c: string): void
  size: number
  onSize(s: number): void
  erase: boolean
  onErase(): void
  canUndo: boolean
  onUndo(): void
  canClear: boolean
  onClear(): void
  /** Nur auf der Mal-Tafel: Ausmalbilder und Spiegeln */
  pictures?: {
    page: string | undefined
    onPick(id: string | undefined): void
    mirror: boolean
    onMirror(): void
  }
}

/**
 * Werkzeuge unter der Tafel, nach Gewicht geordnet: Farben gross zuoberst,
 * darunter Stiftdicke und Radiergummi, Rückgängig und Löschen schlicht
 * rechts; auf der Mal-Tafel zuunterst die Ausmalbilder als Kacheln.
 */
export default function Dock(p: Props) {
  return (
    <div className={d.dock}>
      <div className={d.pal} role="group" aria-label="Farben">
        {COLORS.map(([name, c]) => (
          <button
            key={c}
            style={{ background: c }}
            aria-label={name}
            aria-pressed={!p.erase && c === p.col}
            onClick={() => p.onColor(c)}
          />
        ))}
      </div>
      <div className={d.row}>
        <div className={d.seg} role="group" aria-label="Stiftdicke">
          {SIZES.map(([label, s, px]) => (
            <button
              key={s}
              aria-label={label}
              aria-pressed={s === p.size}
              onClick={() => p.onSize(s)}
            >
              <i
                className={d.dot}
                style={{
                  width: px,
                  height: px,
                  background: p.erase ? 'var(--muted)' : p.col,
                }}
              />
            </button>
          ))}
        </div>
        <button
          className={d.toggle}
          aria-label="Radiergummi"
          aria-pressed={p.erase}
          onClick={p.onErase}
        >
          🧽
        </button>
        <span className={d.spacer} />
        <button
          className={d.ghost}
          aria-label="Rückgängig"
          disabled={!p.canUndo}
          onClick={p.onUndo}
        >
          <Icon name="undo" />
        </button>
        <button
          className={d.ghost}
          aria-label="Neu"
          disabled={!p.canClear}
          onClick={p.onClear}
        >
          <Icon name="trash" />
        </button>
      </div>
      {p.pictures && (
        <div className={d.row}>
          <div className={d.tiles} role="group" aria-label="Bilder">
            <button
              aria-label="Leeres Blatt"
              aria-pressed={!p.pictures.page}
              onClick={() => p.pictures?.onPick(undefined)}
            >
              <span className={d.blank} />
            </button>
            {PICTURES.map((pic) => (
              <button
                key={pic.id}
                aria-label={pic.name}
                aria-pressed={p.pictures?.page === pic.id}
                onClick={() => p.pictures?.onPick(pic.id)}
              >
                {pic.emoji}
              </button>
            ))}
          </div>
          <span className={d.spacer} />
          <button
            className={d.toggle}
            aria-label="Spiegeln"
            aria-pressed={p.pictures.mirror}
            onClick={p.pictures.onMirror}
          >
            🦋
          </button>
        </div>
      )}
    </div>
  )
}
