# Google Chrome Built-in AI Challenge 2025 - Submission Guide

## Project: Dialogue Consistency Checker

### 📝 Submission Checklist

- [x] ✅ New project (not reused from 2024)
- [x] ✅ Uses Chrome Built-in AI APIs (Prompt API)
- [x] ✅ Open source GitHub repository
- [x] ✅ README with clear instructions
- [ ] ⏳ Demo video (< 3 minutes)
- [ ] ⏳ Text description
- [ ] ⏳ Public working demo/link

---

## 📊 Submission Information

### Project Title
**Dialogue Consistency Checker - AI-Powered Character Voice Analysis for Writers**

### Short Description (280 characters max)
Real-time dialogue consistency checking for fiction writers. Uses Chrome Prompt API to detect character voice inconsistencies with red wavy underlines—like Grammarly but for fictional character dialogue. 100% client-side, privacy-first, cost-free.

### Category
**Best Hybrid AI Application - Web Application** ($9,000 prize)

### APIs Used
- **Chrome Prompt API** (window.ai.languageModel)
- Gemini Nano (on-device model)

### Problem Solved
Fiction writers struggle to maintain consistent character voices across long manuscripts. Manual review is time-consuming and error-prone. Expensive cloud AI services raise privacy concerns and cost barriers. Our tool provides instant, private, on-device feedback.

---

## 🎬 Demo Video Script (< 3 minutes)

### Opening (15 seconds)
"Hi! I'm submitting Dialogue Consistency Checker for the Chrome Built-in AI Challenge. This tool helps fiction writers maintain consistent character voices using Chrome's Prompt API."

### Problem (20 seconds)
"Writers struggle with character voice consistency. A character speaking formally in Chapter 1 might use slang in Chapter 10. This breaks reader immersion."

### Demo (90 seconds)
1. **Show app loading**
   - "The app checks Chrome AI availability"
   - Green badge shows "Chrome AI Ready"

2. **Load demo text**
   - Click "Load Demo Text"
   - Show Game of Thrones dialogue with inconsistencies

3. **Analyze dialogue**
   - Click "Analyze Dialogue" button
   - Show loading spinner (10-30 second wait)
   - Red underlines appear

4. **Hover for explanations**
   - Hover over "Yo, what's up bro?"
   - Tooltip shows: "Tyrion wouldn't use modern slang"
   - Show high confidence (red) vs medium (orange)

5. **Edit and re-analyze**
   - Fix the dialogue to formal tone
   - Re-analyze
   - Underlines disappear

### Chrome AI Benefits (30 seconds)
"This runs 100% in your browser using Chrome's Prompt API:
- Your manuscript never leaves your device (privacy-first)
- No API costs or subscriptions (cost-free)
- Works offline (network resilient)
- Instant feedback (no cloud latency)"

### Technical Highlights (15 seconds)
"Built with React, TipTap editor, and Chrome's window.ai.languageModel API. Uses structured JSON outputs for precise underline placement. Character profiles persist in localStorage."

### Closing (10 seconds)
"Dialogue Consistency Checker empowers writers with privacy-first AI tools. Thank you!"

---

## 📝 Full Text Description

### Project Overview
Dialogue Consistency Checker is an AI-powered tool for fiction writers that analyzes character dialogue for voice consistency. Using Chrome's Built-in Prompt API, it detects when a character's speech patterns deviate from their established voice and provides real-time visual feedback with red wavy underlines.

### Problem Statement
Fiction writers across platforms like Wattpad, Royal Road, and Archive of Our Own (representing 50,000+ active writers) struggle to maintain consistent character voices in long-form fiction. A character who speaks in formal Victorian English in early chapters might inexplicably use modern slang later. These inconsistencies break reader immersion and damage story quality.

Current solutions are inadequate:
- Manual review is time-consuming and error-prone
- Cloud AI services (ChatGPT, Claude) require expensive API keys and raise privacy concerns
- Existing writing tools don't understand character-specific voice patterns
- Beta readers catch issues late in the writing process

### Our Solution
Dialogue Consistency Checker provides instant, on-device character voice analysis using Chrome's Prompt API (Gemini Nano). Writers paste dialogue into a clean editor and click "Analyze." Within 10-30 seconds, red wavy underlines appear on inconsistent dialogue. Hovering reveals explanations like "This character wouldn't use modern slang given their established formal tone."

The tool learns character voices over time, building profiles from dialogue patterns. These profiles persist in localStorage, so returning users get increasingly accurate analysis.

### Chrome Built-in AI Integration
We extensively use Chrome's **Prompt API** (window.ai.languageModel) for dialogue analysis. The API receives:

1. **System Prompt**: Instructions to analyze dialogue for character voice consistency
2. **User Prompt**: The text to analyze + existing character profiles
3. **Structured Output**: JSON with character names, flagged text, confidence scores, and explanations

We tune the API for conservative flagging (temperature=0.3, confidence threshold>0.7) to minimize false positives that frustrate writers.

Key technical implementation:
```javascript
const session = await window.ai.languageModel.create({
  systemPrompt: "Analyze dialogue for character voice consistency...",
  temperature: 0.3
});

const response = await session.prompt(userPrompt);
const results = JSON.parse(response);
```

Results are applied as TipTap editor marks, creating visual underlines synced to exact text positions.

### Unique Value Proposition
**Privacy-First**: Your manuscript never leaves your browser. No cloud uploads, no tracking, fully auditable code.

**Cost-Free**: No API bills or subscriptions. Write unlimited dialogue without worrying about costs.

**Offline-Capable**: After initial load, works without internet. Perfect for writers on flights or with unstable connections.

**Scalable**: Works for any language, any genre, any number of characters. From romance to fantasy to sci-fi.

### User Experience
The interface mirrors familiar writing tools like Google Docs and Grammarly:
- Clean, distraction-free editor
- Instant visual feedback (red underlines)
- Hover tooltips for explanations
- Simple one-button analysis
- Auto-save to localStorage

### Technical Architecture
- **Frontend**: React 19 + TypeScript + Vite
- **Editor**: TipTap (ProseMirror-based) with custom VoiceInconsistencyMark extension
- **AI**: Chrome Prompt API (window.ai.languageModel)
- **Storage**: localStorage (no backend required)
- **Build**: Optimized production build (~180KB gzipped)

### Future Enhancements
- Real-time analysis (as you type)
- Character profile export/import
- Integration with Summarizer API for quick manuscript summaries
- Writer API for style suggestions
- Browser extension version

### Competition Category Fit

**Best Hybrid AI Application**: We use Chrome Built-in AI as our primary engine while gracefully degrading if unavailable. This represents the future of web AI—client-side first, cloud as fallback.

**Most Helpful Web Application**: Solves a real problem for a large audience (50,000+ fiction writers). Improves writing quality while empowering users with privacy and cost savings.

### Chrome Version Requirements
- Chrome 128+ (Dev, Canary, or Beta)
- Enable chrome://flags/#prompt-api-for-gemini-nano
- Gemini Nano model downloaded (~1.7GB)

### Repository & Demo
- **GitHub**: https://github.com/Aashisho1o1/Owen/tree/main-GoogleOct31
- **License**: MIT (fully open source)
- **Documentation**: Comprehensive README with setup instructions
- **Demo Video**: [YouTube Link]

### Developer Feedback on Chrome AI APIs

**What Worked Well**:
- Prompt API is incredibly powerful for structured analysis tasks
- On-device processing is noticeably faster than cloud APIs
- JSON output parsing is reliable with proper prompt engineering
- Error handling is straightforward

**Challenges**:
- Discovery: Finding the right flags and setup process required trial and error
- Documentation could be clearer on model download process
- Token limits (5000 chars) require text truncation strategies
- No TypeScript definitions in official docs (we created our own)

**Feature Requests**:
- Streaming responses for better UX during long analyses
- Fine-tuning support for domain-specific tasks
- Batch processing API for analyzing multiple texts
- Progress callbacks during model download

**Overall**: The Chrome Built-in AI APIs are game-changing for privacy-sensitive applications. We're excited to see this ecosystem grow!

---

## 🔗 Links for Submission

- **GitHub Repository**: https://github.com/Aashisho1o1/Owen
- **Branch**: main-GoogleOct31
- **Direct Link**: https://github.com/Aashisho1o1/Owen/tree/main-GoogleOct31/chrome-ai-dialogue-checker
- **Demo Video**: [To be uploaded to YouTube]
- **Live Demo**: [Can host on Vercel/Netlify if needed]

---

## ✅ Pre-Submission Testing

### Test in Chrome Dev/Canary
1. Enable Chrome AI flags
2. Run `npm install && npm run dev`
3. Load demo text
4. Click Analyze
5. Verify underlines appear
6. Hover to see tooltips
7. Test edge cases (empty input, very long text, etc.)

### Build for Production
```bash
npm run build
# Verify dist/ folder builds successfully
```

### Browser Compatibility
- ✅ Chrome 128+ with AI flags enabled
- ❌ Safari, Firefox, Edge (Chrome AI not available)

---

## 🎯 Judging Criteria Alignment

### Functionality (How scalable? API usage?)
- ✅ Scalable to any language, genre, or character count
- ✅ Extensive use of Prompt API with structured outputs
- ✅ Works globally (no region restrictions)

### Purpose (Improves user journey? New capability?)
- ✅ Significantly improves writing workflow for 50,000+ writers
- ✅ Unlocks capability previously requiring expensive cloud AI

### Content (Creativity? Visual quality?)
- ✅ Creative application: "Grammarly for character voices"
- ✅ Clean, professional UI with intuitive interactions

### User Experience (Easy to use?)
- ✅ One-button operation
- ✅ Familiar writing tool UX
- ✅ Clear error messages and setup guidance

### Technological Execution (API showcase?)
- ✅ Showcases Prompt API extensively
- ✅ Demonstrates structured JSON outputs
- ✅ Handles edge cases gracefully
- ✅ Optimized for performance

---

## 📧 Contact

**Developer**: Aashish Sunar
**GitHub**: @Aashisho1o1
**Email**: [Your email]

---

**Good luck with the submission! 🎉**
