export type TechnologyCategory =
  | 'Foundation & Reasoning'
  | 'Perception & Embodiment'
  | 'Interaction & Spatial'
  | 'Compute & Frontier';

export type ExplanationLevel = 'beginner' | 'intermediate' | 'advanced';

export interface PlanetConfig {
  orbitRadius: number;
  orbitSpeed: number;
  orbitInclination: number;
  initialAngle: number;
  size: number;
  color: string;
  secondaryColor: string;
  emissive: string;
  hasRing?: boolean;
  ringColor?: string;
  moons?: number;
  surfaceStyle: 'plasma' | 'crystalline' | 'grid' | 'banded' | 'nebula' | 'metallic' | 'quantum';
  rotationSpeed: number;
}

export interface LearningResource {
  title: string;
  source: string;
  url: string;
  type: 'Paper' | 'Course' | 'Guide' | 'Documentation';
}

export interface Technology {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  category: TechnologyCategory;
  maturity: 'Production' | 'Rapidly Maturing' | 'Active Research' | 'Exploratory';
  accentColor: string;
  summary: string;
  explanations: Record<ExplanationLevel, string>;
  howItWorks: { step: string; title: string; detail: string }[];
  keyConcepts: { term: string; definition: string }[];
  applications: string[];
  advantages: string[];
  limitations: string[];
  industryUseCases: { industry: string; useCase: string }[];
  relatedIds: string[];
  resources: LearningResource[];
  planet: PlanetConfig;
}

export type DiscoveryCategory =
  | 'Research Papers'
  | 'Model Releases'
  | 'Robotics & Physical AI'
  | 'Breakthroughs'
  | 'Industry Standards';

export interface DiscoveryItem {
  id: string;
  title: string;
  summary: string;
  date: string;
  source: string;
  url: string;
  category: DiscoveryCategory;
  significance: 'Landmark' | 'Major' | 'Notable';
  tags: string[];
}

export type TimelineStatus = 'documented_history' | 'current_research' | 'future_scenario';

export interface TimelineEntry {
  id: string;
  year: string;
  sortYear: number;
  title: string;
  era: string;
  status: TimelineStatus;
  summary: string;
  impact: string;
  sourceNote: string;
  color: string;
  keyFigures?: string[];
}
