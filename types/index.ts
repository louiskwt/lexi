export type ExamMode = "ielts" | "hkdse";

export type GameId = "word-finder" | "wordle" | "spelling";

export interface Game {
  id: GameId;
  title: string;
  description: string;
  icon: string;
}
