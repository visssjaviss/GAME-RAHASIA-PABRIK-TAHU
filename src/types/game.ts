export type DifficultyTier =
  | 'Dasar'
  | 'Dasar-Menengah'
  | 'Menengah'
  | 'Menengah-Sulit'
  | 'Tantangan Akhir';

export type DiagramId =
  | 'solid_vs_liquid'
  | 'soybean_soaking'
  | 'grinding_shape'
  | 'grinder_energy'
  | 'stove_heat_energy'
  | 'boiling_evaporation'
  | 'filtering_separation'
  | 'coagulation_curd'
  | 'pressing_molding'
  | 'full_tofu_chain';

export interface ClueItem {
  id: string;
  title: string;
  subtitle: string;
  diagramId: DiagramId;
  locationHint: string;
  scienceSummary: string;
  keyPoints: string[];
  mysteryNote: string;
  /** 3D position inside the room (x, y, z) */
  position: [number, number, number];
  /** Visual prop variant in 3D */
  propType:
    | 'notebook'
    | 'jar'
    | 'millstone'
    | 'crank'
    | 'thermometer'
    | 'potlid'
    | 'strainer'
    | 'vinegar'
    | 'mold'
    | 'journal';
}

export interface QuizQuestion {
  id: string;
  relatedClueId: string;
  conceptTag: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  hintIfWrong: string;
}

export interface RoomLevel {
  levelNumber: number;
  id: string;
  roomName: string;
  tofuStage: string;
  difficulty: DifficultyTier;
  learningObjective: string;
  atmosphereDescription: string;
  chalkboardTitle: string;
  chalkboardSteps: string[];
  accentColor: string;
  wallColor: number;
  floorColor: number;
  clues: [ClueItem, ClueItem];
  questions: [QuizQuestion, QuizQuestion];
  unlockStoryFragment: string;
}

export interface InteractableTarget {
  type: 'clue' | 'door';
  id: string;
  label: string;
  distance: number;
}
