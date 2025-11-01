// TypeScript definitions for Chrome Built-in AI APIs
// Based on Chrome 128+ Prompt API specification

export interface AILanguageModelCapabilities {
  available: 'readily' | 'after-download' | 'no';
  defaultTemperature?: number;
  defaultTopK?: number;
  maxTopK?: number;
}

export interface AILanguageModelCreateOptions {
  signal?: AbortSignal;
  systemPrompt?: string;
  initialPrompts?: Array<{
    role: 'system' | 'user' | 'assistant';
    content: string;
  }>;
  temperature?: number;
  topK?: number;
}

export interface AILanguageModel {
  prompt(input: string, options?: { signal?: AbortSignal }): Promise<string>;
  promptStreaming(input: string, options?: { signal?: AbortSignal }): ReadableStream;
  countPromptTokens(input: string): Promise<number>;
  destroy(): void;
}

export interface AILanguageModelFactory {
  create(options?: AILanguageModelCreateOptions): Promise<AILanguageModel>;
  capabilities(): Promise<AILanguageModelCapabilities>;
}

export interface ChromeAI {
  languageModel: AILanguageModelFactory;
}

declare global {
  interface Window {
    ai?: ChromeAI;
  }

  const ai: ChromeAI | undefined;
}

export {};
