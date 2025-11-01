import { useState, useEffect } from 'react';
import { Editor } from './components/Editor';
import {
  checkChromeAI,
  analyzeDialogue,
  extractDialogue,
  type DialogueInconsistency,
} from './services/chromeAI';
import {
  getSavedText,
  saveText,
  getCharacterProfiles,
  updateCharacterProfile,
} from './services/localStorage';
import './App.css';

const DEMO_TEXT = `"I'm going to kill you," Tyrion said calmly, sipping his wine.

"Yo, what's up bro?" replied Tyrion with a goofy grin.

Arya stepped forward. "A girl has no name."

"Hey guys, I'm totally Arya Stark!" she shouted excitedly.

Jon Snow frowned. "Winter is coming."

"Whatever, dude. Like, winter's not even that bad," Jon said casually.`;

function App() {
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiStatus, setAiStatus] = useState<{ available: boolean; reason?: string } | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const [analysisResults, setAnalysisResults] = useState<DialogueInconsistency[]>([]);

  // Check Chrome AI availability on mount
  useEffect(() => {
    checkChromeAI().then(setAiStatus);

    // Load saved text
    const saved = getSavedText();
    if (saved) {
      setContent(saved);
    }
  }, []);

  // Auto-save content
  useEffect(() => {
    if (content) {
      const timeoutId = setTimeout(() => {
        saveText(content);
      }, 1000);
      return () => clearTimeout(timeoutId);
    }
  }, [content]);

  const handleAnalyze = async () => {
    setError(null);
    setIsAnalyzing(true);
    setAnalysisResults([]);

    // Clear existing underlines
    const editor = (window as any).__editor;
    if (editor) {
      editor.commands.unsetVoiceInconsistency();
    }

    try {
      // Get existing character profiles
      const profiles = getCharacterProfiles();

      // Analyze with Chrome AI
      const result = await analyzeDialogue(content, profiles);

      console.log('Analysis result:', result);
      setAnalysisResults(result.results || []);

      // Apply underlines to editor
      if (editor && result.results && result.results.length > 0) {
        result.results.forEach((inconsistency) => {
          const { flagged_text, character_name, confidence_score, explanation, confidenceLevel } =
            inconsistency;

          // Find the text in the editor
          const doc = editor.state.doc;
          const text = doc.textContent;
          const index = text.indexOf(flagged_text);

          if (index !== -1) {
            const from = index + 1; // TipTap positions are 1-indexed
            const to = from + flagged_text.length;

            // Apply the mark
            editor
              .chain()
              .focus()
              .setTextSelection({ from, to })
              .setVoiceInconsistency({
                character: character_name,
                confidence: confidence_score,
                explanation,
                confidenceLevel,
              })
              .run();
          }
        });

        // Update character profiles
        result.results.forEach((inconsistency) => {
          updateCharacterProfile(inconsistency.character_name, inconsistency.flagged_text);
        });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadDemo = () => {
    setContent(DEMO_TEXT);
    setAnalysisResults([]);
  };

  const handleClear = () => {
    setContent('');
    setAnalysisResults([]);
    const editor = (window as any).__editor;
    if (editor) {
      editor.commands.unsetVoiceInconsistency();
    }
  };

  const dialogueCount = extractDialogue(content).length;

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">Dialogue Consistency Checker</h1>
          <p className="app-subtitle">AI-powered character voice analysis for fiction writers</p>
        </div>
        <div className="chrome-ai-status">
          {aiStatus === null ? (
            <span className="status-checking">Checking Chrome AI...</span>
          ) : aiStatus.available ? (
            <span className="status-available">✓ Chrome AI Ready</span>
          ) : (
            <span className="status-unavailable">✗ Chrome AI Unavailable</span>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-section">
            <h3>How to Use</h3>
            <ol>
              <li>Paste your dialogue into the editor</li>
              <li>Click "Analyze Dialogue" button</li>
              <li>Red wavy underlines show inconsistencies</li>
              <li>Hover over underlines for explanations</li>
            </ol>
          </div>

          <div className="sidebar-section">
            <h3>Quick Actions</h3>
            <button onClick={handleLoadDemo} className="btn btn-secondary" disabled={isAnalyzing}>
              Load Demo Text
            </button>
            <button onClick={handleClear} className="btn btn-secondary" disabled={isAnalyzing}>
              Clear Editor
            </button>
          </div>

          {dialogueCount > 0 && (
            <div className="sidebar-section">
              <h3>Statistics</h3>
              <p className="stat">
                <strong>{dialogueCount}</strong> dialogue snippets detected
              </p>
              <p className="stat">
                <strong>{analysisResults.length}</strong> inconsistencies found
              </p>
            </div>
          )}

          {!aiStatus?.available && aiStatus?.reason && (
            <div className="sidebar-section error-section">
              <h3>⚠️ Setup Required</h3>
              <p className="error-text">{aiStatus.reason}</p>
              <p className="help-text">
                Need help? Visit{' '}
                <a
                  href="https://developer.chrome.com/docs/ai/built-in"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chrome AI Documentation
                </a>
              </p>
            </div>
          )}
        </aside>

        {/* Editor Area */}
        <div className="editor-area">
          <div className="editor-toolbar">
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !aiStatus?.available || !content.trim()}
              className="btn btn-primary analyze-btn"
            >
              {isAnalyzing ? (
                <>
                  <span className="spinner"></span>
                  Analyzing...
                </>
              ) : (
                'Analyze Dialogue'
              )}
            </button>

            {isAnalyzing && (
              <span className="analyzing-hint">
                This may take 10-30 seconds depending on text length...
              </span>
            )}
          </div>

          <Editor content={content} onChange={setContent} editable={!isAnalyzing} />

          {error && (
            <div className="error-banner">
              <strong>Error:</strong> {error}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>
          Built with Chrome Built-in AI (Prompt API) • Privacy-first: Your text never leaves your
          browser
        </p>
      </footer>
    </div>
  );
}

export default App;
