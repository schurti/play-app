/**
 * Bildwörter für die Sprachspiele: Emoji und Wort mit Silbentrennung („Ba-na-ne“).
 * Wörter, die man in der Schweiz anders sagt (Rüebli), sind bewusst weggelassen.
 */

export interface Word {
  emoji: string
  /** Das Wort, z. B. „Banane“ */
  word: string
  /** Silben, z. B. ["Ba", "na", "ne"] */
  syllables: string[]
}

const w = (emoji: string, split: string): Word => {
  const syllables = split.split('-')
  return { emoji, word: syllables.join(''), syllables }
}

export const WORDS: readonly Word[] = [
  // eine Silbe
  w('🐭', 'Maus'),
  w('🏠', 'Haus'),
  w('⚽', 'Ball'),
  w('🐶', 'Hund'),
  w('🌙', 'Mond'),
  w('🐟', 'Fisch'),
  w('🐮', 'Kuh'),
  w('🚂', 'Zug'),
  w('🚌', 'Bus'),
  w('👒', 'Hut'),
  w('👂', 'Ohr'),
  w('⌚', 'Uhr'),
  w('🌳', 'Baum'),
  w('🦊', 'Fuchs'),
  w('❤️', 'Herz'),
  w('🍦', 'Eis'),
  w('🦷', 'Zahn'),
  w('⛵', 'Boot'),
  w('🍄', 'Pilz'),
  w('🪺', 'Nest'),
  w('🐸', 'Frosch'),
  w('🐻', 'Bär'),
  w('📖', 'Buch'),
  w('🐴', 'Pferd'),
  w('🐑', 'Schaf'),
  w('🐷', 'Schwein'),
  w('🐓', 'Hahn'),
  w('🪱', 'Wurm'),
  w('🌭', 'Wurst'),
  w('🏰', 'Burg'),
  w('✏️', 'Stift'),
  // zwei Silben
  w('🍎', 'Ap-fel'),
  w('☀️', 'Son-ne'),
  w('🐯', 'Ti-ger'),
  w('🐇', 'Ha-se'),
  w('👃', 'Na-se'),
  w('🌹', 'Ro-se'),
  w('🚗', 'Au-to'),
  w('🐱', 'Kat-ze'),
  w('🦆', 'En-te'),
  w('🐒', 'Af-fe'),
  w('🍐', 'Bir-ne'),
  w('🌷', 'Blu-me'),
  w('🕯️', 'Ker-ze'),
  w('🦓', 'Ze-bra'),
  w('🧦', 'So-cke'),
  w('🐌', 'Schne-cke'),
  w('🦁', 'Lö-we'),
  w('🦔', 'I-gel'),
  w('🐫', 'Ka-mel'),
  w('🥝', 'Ki-wi'),
  w('🍕', 'Piz-za'),
  w('🌴', 'Pal-me'),
  w('🐝', 'Bie-ne'),
  w('🧸', 'Ted-dy'),
  w('☕', 'Tas-se'),
  w('🧀', 'Kä-se'),
  w('🎒', 'Ruck-sack'),
  w('🧳', 'Kof-fer'),
  w('🎈', 'Bal-lon'),
  w('🦉', 'Eu-le'),
  w('🐍', 'Schlan-ge'),
  w('🏝️', 'In-sel'),
  w('🛸', 'U-fo'),
  w('🎁', 'Ge-schenk'),
  w('🥒', 'Gur-ke'),
  w('🦕', 'Di-no'),
  w('🐬', 'Del-fin'),
  w('🪶', 'Fe-der'),
  w('☁️', 'Wol-ke'),
  w('🍝', 'Nu-deln'),
  w('🥄', 'Löf-fel'),
  w('🪜', 'Lei-ter'),
  w('☃️', 'Schnee-mann'),
  w('🎂', 'Tor-te'),
  w('🍇', 'Trau-ben'),
  w('🥨', 'Bre-zel'),
  w('🦀', 'Krab-be'),
  w('🥁', 'Trom-mel'),
  w('🦴', 'Kno-chen'),
  // drei Silben
  w('🍌', 'Ba-na-ne'),
  w('🐜', 'A-mei-se'),
  w('🍍', 'A-na-nas'),
  w('🐘', 'E-le-fant'),
  w('🐙', 'Ok-to-pus'),
  w('🍊', 'O-ran-ge'),
  w('🍋', 'Zi-tro-ne'),
  w('🦒', 'Gi-raf-fe'),
  w('🎸', 'Gi-tar-re'),
  w('🚀', 'Ra-ke-te'),
  w('☂️', 'Re-gen-schirm'),
  w('🍅', 'To-ma-te'),
  w('🦋', 'Schmet-ter-ling'),
  w('🍔', 'Ham-bur-ger'),
  w('🐊', 'Kro-ko-dil'),
  w('🚁', 'Hub-schrau-ber'),
  w('☎️', 'Te-le-fon'),
  w('🚒', 'Feu-er-wehr'),
  w('🦜', 'Pa-pa-gei'),
  w('🤖', 'Ro-bo-ter'),
  w('🐿️', 'Eich-hörn-chen'),
  w('🦇', 'Fle-der-maus'),
  w('🏍️', 'Mo-tor-rad'),
  w('🍓', 'Erd-bee-re'),
  w('🦗', 'Heu-schre-cke'),
  w('🐢', 'Schild-krö-te'),
  w('🎤', 'Mi-kro-fon'),
  w('🦩', 'Fla-min-go'),
  w('📷', 'Ka-me-ra'),
  w('🐧', 'Pin-gu-in'),
  // vier und mehr Silben
  w('🌈', 'Re-gen-bo-gen'),
  w('🚑', 'Kran-ken-wa-gen'),
  w('🍫', 'Scho-ko-la-de'),
  w('🫐', 'Hei-del-bee-re'),
  w('🛁', 'Ba-de-wan-ne'),
  w('🍉', 'Was-ser-me-lo-ne'),
  w('🐞', 'Ma-ri-en-kä-fer'),
]

/**
 * Wörter mit klarem Anfangslaut: keine Zwielaute (Au, Ei, Eu), kein Sch/St/Sp/Pf/Ch,
 * und keine Buchstaben, die anders klingen (V, C, Q, X, Y).
 */
export function hasClearStart(word: string): boolean {
  return !/^(au|ei|eu|äu|sch|st|sp|pf|ch|qu|ph|[vcxy])/i.test(word)
}

/** Anfangsbuchstabe (gross), z. B. „M“ für „Maus“. */
export function initial(word: string): string {
  return word[0].toUpperCase()
}

/** Wörter, die sich gut aus Buchstaben legen lassen (ohne Sch, Ch, Ck). */
export function isBuildable(word: string): boolean {
  return !/(sch|ch|ck|ph|qu|ß)/i.test(word)
}
