// localStorage service for character profiles

const CHARACTER_PROFILES_KEY = 'dialogue-checker-character-profiles';
const DOCUMENT_TEXT_KEY = 'dialogue-checker-document-text';

export interface CharacterProfile {
  name: string;
  samples: string[];
  traits: {
    formality?: string;
    vocabulary?: string[];
    patterns?: string[];
  };
  lastUpdated: string;
}

/**
 * Get all character profiles from localStorage
 */
export function getCharacterProfiles(): Record<string, CharacterProfile> {
  try {
    const stored = localStorage.getItem(CHARACTER_PROFILES_KEY);
    if (!stored) return {};
    return JSON.parse(stored);
  } catch (error) {
    console.error('Error loading character profiles:', error);
    return {};
  }
}

/**
 * Save character profiles to localStorage
 */
export function saveCharacterProfiles(profiles: Record<string, CharacterProfile>): void {
  try {
    localStorage.setItem(CHARACTER_PROFILES_KEY, JSON.stringify(profiles));
  } catch (error) {
    console.error('Error saving character profiles:', error);
  }
}

/**
 * Add or update a character profile
 */
export function updateCharacterProfile(
  characterName: string,
  sample: string,
  traits?: CharacterProfile['traits']
): void {
  const profiles = getCharacterProfiles();

  if (!profiles[characterName]) {
    profiles[characterName] = {
      name: characterName,
      samples: [],
      traits: traits || {},
      lastUpdated: new Date().toISOString(),
    };
  }

  // Add new sample
  if (!profiles[characterName].samples.includes(sample)) {
    profiles[characterName].samples.push(sample);
  }

  // Update traits if provided
  if (traits) {
    profiles[characterName].traits = {
      ...profiles[characterName].traits,
      ...traits,
    };
  }

  profiles[characterName].lastUpdated = new Date().toISOString();

  saveCharacterProfiles(profiles);
}

/**
 * Clear all character profiles
 */
export function clearCharacterProfiles(): void {
  localStorage.removeItem(CHARACTER_PROFILES_KEY);
}

/**
 * Get saved document text
 */
export function getSavedText(): string {
  try {
    return localStorage.getItem(DOCUMENT_TEXT_KEY) || '';
  } catch (error) {
    console.error('Error loading saved text:', error);
    return '';
  }
}

/**
 * Save document text
 */
export function saveText(text: string): void {
  try {
    localStorage.setItem(DOCUMENT_TEXT_KEY, text);
  } catch (error) {
    console.error('Error saving text:', error);
  }
}
