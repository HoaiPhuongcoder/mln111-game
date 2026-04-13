export type Screen = 'intro' | 'name' | 'bridge0' | 'learn1' | 'stage1' | 'bridge1' | 'learn2' | 'stage2' | 'bridge2' | 'learn3' | 'stage3' | 'final';

export interface StoryBridgeData {
  id: string;
  scene: string;        // short scene label e.g. "Thư Viện Cổ"
  lines: string[];      // array of sentences, shown one by one typewriter-style
  cta: string;          // button label
  theme: 'blue' | 'purple' | 'orange' | 'indigo';
  emoji: string;
}

export interface Stage1Question {
  id: number;
  phenomenon: string;
  icon: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface Stage2Item {
  id: number;
  text: string;
  icon: string;
  category: 'kha-nang' | 'hien-thuc';
  explanation: string;
}

export interface Stage3Question {
  id: number;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface GameState {
  stage1Score: number;
  stage2Score: number;
  stage3Score: number;
  playerName: string;
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  percent: number;
  timeMs: number;   // total quiz time in milliseconds (stage1 → stage3 done)
  date: string;
}

export interface KnowledgeStep {
  emoji: string;
  title: string;
  subtitle: string;
  body: string;
  highlight?: { label: string; color: string }[];
  diagram?: { from: string; arrow: string; to: string };
}

export interface KnowledgeData {
  stageNum: string;
  stageTitle: string;
  theme: 'blue' | 'purple' | 'orange';
  steps: KnowledgeStep[];
}
