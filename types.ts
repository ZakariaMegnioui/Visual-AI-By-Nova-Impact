export interface SocialFormat {
  id: string;
  name: string;
  width: number;
  height: number;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

export interface BrandColor {
    name: string;
    hex: string;
}

export interface BrandInfo {
  logo: string | null; // Base64 string
  colors: BrandColor[];
  font: string;
}

export interface GeneratedImage {
  id: string;
  name: string;
  url: string;
}

export interface ScenarioScene {
  id: number;
  description: string;
  visual_style: string;
  voiceover: string;
}

export interface ScenarioCTA {
  text: string;
  legal_disclaimer: string;
}

export interface ScenarioData {
  scenario_title: string;
  language: string;
  duration: string;
  scenes: ScenarioScene[];
  cta: ScenarioCTA;
}

export interface Scenario {
  id: string;
  title: string;
  data: ScenarioData;
}
