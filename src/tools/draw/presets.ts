/**
 * Was die Mal-Tafel je Spiel anders macht, gewählt über die Spiel-ID.
 * Spiele ohne Eintrag bekommen die leere Tafel.
 */
export interface DrawPreset {
  /** Vorlage, mit der die Tafel startet (siehe `pages.ts`) */
  page?: string
  /** Ausmalbilder und Spiegeln zur Auswahl */
  pictures?: boolean
  /**
   * - `oneLine`: Ein einziger Strich, danach ist das Bild fertig.
   * - `house`: Haus vom Nikolaus mit Silben und Linienzähler.
   * - `verse`: „Punkt, Punkt, Komma, Strich“ Schritt für Schritt.
   */
  mode?: 'oneLine' | 'house' | 'verse'
}

export const DRAW_PRESETS: Readonly<Record<string, DrawPreset>> = {
  maltafel: { pictures: true },
  dreigewinnt: { page: 'grid3' },
  nikolaushaus: { page: 'nikolaus', mode: 'house' },
  einlinienbild: { mode: 'oneLine' },
  mondgesicht: { mode: 'verse' },
}

/** Silben des Nikolaus-Verses, eine pro Linie */
export const HOUSE_SYLLABLES = [
  'Das',
  'ist',
  'das',
  'Haus',
  'vom',
  'Ni',
  'ko',
  'laus',
] as const

/** Der Mondgesicht-Vers, ein Teil pro Strich (Anzeige und Vorlesen) */
export const VERSE = [
  'Punkt,',
  'Punkt,',
  'Komma,',
  'Strich –',
  'fertig ist das Mondgesicht!',
] as const
