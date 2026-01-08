
export interface WisdomPerspective {
  teacher: string;
  perspective: string;
  advice: string;
  quote?: string;
}

export interface SynthesisResult {
  krishnamurti: WisdomPerspective;
  osho: WisdomPerspective;
  bhagavadGita: WisdomPerspective;
  dynamicPhilosopher: WisdomPerspective;
  scientific: WisdomPerspective;
  unifiedSynthesis: string;
}

export enum LoadingState {
  IDLE = 'IDLE',
  SEEKING = 'SEEKING',
  ERROR = 'ERROR'
}
