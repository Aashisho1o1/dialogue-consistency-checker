// Chrome Built-in AI Service for Dialogue Consistency Analysis

export interface DialogueInconsistency {
  character_name: string;
  flagged_text: string;
  is_consistent: boolean;
  confidence_score: number;
  explanation: string;
  suggestions?: string[];
  confidenceLevel: 'low' | 'medium' | 'high';
}

export interface AnalysisResult {
  results: DialogueInconsistency[];
  characterProfiles?: Record<string, any>;
}

export interface ChromeAIStatus {
  available: boolean;
  reason?: string;
}

/**
 * Check if Chrome Built-in AI is available
 */
export async function checkChromeAI(): Promise<ChromeAIStatus> {
  // Check if window.ai exists
  if (!('ai' in window) || !(window.ai as any)) {
    return {
      available: false,
      reason: 'Chrome Built-in AI not supported. Please use Chrome 128+ with AI features enabled.',
    };
  }

  try {
    const capabilities = await (window.ai as any).languageModel.capabilities();

    if (capabilities.available === 'no') {
      return {
        available: false,
        reason: 'AI model is not available on this device.',
      };
    }

    if (capabilities.available === 'after-download') {
      return {
        available: false,
        reason: 'AI model needs to be downloaded. Please wait for download to complete.',
      };
    }

    return { available: true };
  } catch (error) {
    return {
      available: false,
      reason: `Error checking AI availability: ${error instanceof Error ? error.message : 'Unknown error'}`,
    };
  }
}

/**
 * System prompt for dialogue consistency analysis
 */
const SYSTEM_PROMPT = `You are a dialogue consistency analyzer for fiction writers. Your job is to:

1. Detect character voices from dialogue patterns
2. Identify when a character's dialogue seems inconsistent with their established voice
3. Consider: formality, vocabulary, sentence structure, emotional tone, speech patterns

Rules:
- Only flag CLEAR inconsistencies (confidence > 0.7)
- Focus on dialogue within quotes or after "CHARACTER:"
- Build character profiles from earlier dialogue in the text
- Return structured JSON only (no additional text)
- Be conservative - false positives frustrate writers

Confidence Levels:
- 0.9-1.0: high (definitely inconsistent)
- 0.7-0.89: medium (likely inconsistent)
- Below 0.7: don't flag it`;

/**
 * Analyze dialogue for character voice consistency using Chrome AI
 */
export async function analyzeDialogue(
  text: string,
  existingProfiles?: Record<string, any>
): Promise<AnalysisResult> {
  const status = await checkChromeAI();

  if (!status.available) {
    throw new Error(status.reason || 'Chrome AI not available');
  }

  try {
    // Create AI session with system prompt
    const session = await (window.ai as any).languageModel.create({
      systemPrompt: SYSTEM_PROMPT,
      temperature: 0.3, // Low temperature for consistent analysis
    });

    // Build user prompt
    const userPrompt = `Analyze this text for dialogue consistency:

"""
${text.substring(0, 5000)} ${text.length > 5000 ? '[... truncated for analysis]' : ''}
"""

${existingProfiles ? `Previous character profiles:
${JSON.stringify(existingProfiles, null, 2)}` : 'No previous character profiles.'}

Return JSON in this exact format:
{
  "results": [
    {
      "character_name": "CharacterName",
      "flagged_text": "exact dialogue to underline",
      "is_consistent": false,
      "confidence_score": 0.85,
      "explanation": "Brief explanation of why it's inconsistent",
      "suggestions": ["Suggestion 1", "Suggestion 2"]
    }
  ]
}

Only include inconsistencies with confidence > 0.7. Be conservative.`;

    // Get response from Chrome AI
    console.log('🤖 Sending prompt to Chrome AI...');
    const response = await session.prompt(userPrompt);
    console.log('✅ Received response from Chrome AI');

    // Parse JSON response
    let parsedResponse: AnalysisResult;
    try {
      // Try to extract JSON from response (in case AI adds extra text)
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedResponse = JSON.parse(jsonMatch[0]);
      } else {
        parsedResponse = JSON.parse(response);
      }
    } catch (parseError) {
      console.error('Failed to parse AI response:', response);
      throw new Error('AI returned invalid JSON format');
    }

    // Add confidence levels based on scores
    if (parsedResponse.results) {
      parsedResponse.results = parsedResponse.results.map((result) => ({
        ...result,
        confidenceLevel:
          result.confidence_score >= 0.9
            ? 'high'
            : result.confidence_score >= 0.7
            ? 'medium'
            : 'low',
      }));
    }

    // Clean up session
    session.destroy();

    return parsedResponse;
  } catch (error) {
    console.error('Chrome AI analysis error:', error);
    throw new Error(
      `Analysis failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}

/**
 * Extract dialogue from text for preview
 */
export function extractDialogue(text: string): string[] {
  const dialoguePatterns = [
    /"([^"]{2,})"/g, // Standard quotes
    /'([^']{2,})'/g, // Single quotes
    /([A-Z][a-z]+):\s*"([^"]+)"/g, // Character name: "dialogue"
  ];

  const dialogues: string[] = [];

  for (const pattern of dialoguePatterns) {
    const matches = text.matchAll(pattern);
    for (const match of matches) {
      const dialogue = match[1] || match[2];
      if (dialogue && dialogue.length > 10) {
        dialogues.push(dialogue.trim());
      }
    }
  }

  return [...new Set(dialogues)]; // Remove duplicates
}
