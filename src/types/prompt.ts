export type OutputLanguage = 'id' | 'en' | 'bilingual';
export type ComplexityLevel = 'simple' | 'standard' | 'complete';
export type WorkspaceTab = 'builder' | 'templates' | 'guide' | 'history';

export interface PromptFeatureItem {
  name: string;
  description: string;
}

export interface PromptPageItem {
  name: string;
  purpose: string;
}

export interface PromptBlueprint {
  appTitle: string;
  summary: string;
  masterPrompt: string;
  targetUsers: string[];
  coreFeatures: PromptFeatureItem[];
  pages: PromptPageItem[];
  dataEntities: string[];
  refinementSuggestions: string[];
}

export interface PromptConfig {
  idea: string;
  platform: string;
  techStack: string;
  database: string;
  deployTarget: string;
  designStyle: string;
  outputLanguage: OutputLanguage;
  selectedFeatures: string[];
  complexity: ComplexityLevel;
  deepThinking: boolean;
}

export interface PromptHistoryItem {
  id: string;
  createdAt: string;
  source: 'ai' | 'template';
  config: PromptConfig;
  blueprint: PromptBlueprint;
}

export interface StarterTemplate {
  id: string;
  title: string;
  category: string;
  summary: string;
  config: PromptConfig;
  initialBlueprint?: PromptBlueprint;
}
