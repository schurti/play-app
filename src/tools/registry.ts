import type { ComponentType } from 'react'
import type { ToolId } from './ids'
import type { ToolProps } from './ToolProps'
import ColorTool from './color/ColorTool'
import NumberTool from './number/NumberTool'
import LetterTool from './letter/LetterTool'
import ShapeTool from './shape/ShapeTool'
import AnimalTool from './animal/AnimalTool'
import YogaTool from './yoga/YogaTool'
import StoryTool from './story/StoryTool'
import DiceTool from './dice/DiceTool'
import CommandsTool from './commands/CommandsTool'
import DanceTool from './dance/DanceTool'
import RhythmTool from './rhythm/RhythmTool'
import BreathTool from './breath/BreathTool'
import DrawTool from './draw/DrawTool'
import TreasureTool from './treasure/TreasureTool'
import MonsterTool from './monster/MonsterTool'
import ExplainTool from './explain/ExplainTool'
import TermTool from './term/TermTool'
import AnimalFactsTool from './animalfacts/AnimalFactsTool'
import FishTool from './fish/FishTool'
import PairsTool from './pairs/PairsTool'
import RobotTool from './robot/RobotTool'
import SoundTool from './sound/SoundTool'
import SyllableTool from './syllable/SyllableTool'
import PatternTool from './pattern/PatternTool'
import ScaleTool from './scale/ScaleTool'
import ShopTool from './shop/ShopTool'
import ClockTool from './clock/ClockTool'
import ShadowTool from './shadow/ShadowTool'
import SpotTool from './spot/SpotTool'
import PuzzleTool from './puzzle/PuzzleTool'
import SudokuTool from './sudoku/SudokuTool'
import MazeTool from './maze/MazeTool'
import KimTool from './kim/KimTool'
import PipeTool from './pipes/PipeTool'
import FigureTool from './figure/FigureTool'
import ParkTool from './parking/ParkTool'
import HouseTool from './houses/HouseTool'

/** Alle Werkzeuge statisch gebündelt (offline-sicher); ein fehlendes Werkzeug ist ein Typfehler. */
export const TOOLS: Record<ToolId, ComponentType<ToolProps>> = {
  color: ColorTool,
  number: NumberTool,
  letter: LetterTool,
  shape: ShapeTool,
  animal: AnimalTool,
  yoga: YogaTool,
  story: StoryTool,
  dice: DiceTool,
  commands: CommandsTool,
  dance: DanceTool,
  rhythm: RhythmTool,
  breath: BreathTool,
  draw: DrawTool,
  treasure: TreasureTool,
  monster: MonsterTool,
  explain: ExplainTool,
  term: TermTool,
  animalfacts: AnimalFactsTool,
  fish: FishTool,
  pairs: PairsTool,
  robot: RobotTool,
  sound: SoundTool,
  syllable: SyllableTool,
  pattern: PatternTool,
  scale: ScaleTool,
  shop: ShopTool,
  clock: ClockTool,
  shadow: ShadowTool,
  spot: SpotTool,
  puzzle: PuzzleTool,
  sudoku: SudokuTool,
  maze: MazeTool,
  kim: KimTool,
  pipes: PipeTool,
  figure: FigureTool,
  parking: ParkTool,
  houses: HouseTool,
}
