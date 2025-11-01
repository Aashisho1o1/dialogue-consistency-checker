# Testing Guide - Dialogue Consistency Checker

## Quick Test (5 minutes)

### 1. Start the App
```bash
npm run dev
```
Open http://localhost:5173 in Chrome Dev/Canary

### 2. Verify Chrome AI Status
Look at top-right corner:
- ✅ Should show: "✓ Chrome AI Ready" (green badge)
- ❌ If shows: "✗ Chrome AI Unavailable" → Check Chrome AI setup

### 3. Test Demo Workflow

#### Load Demo Text
1. Click **"Load Demo Text"** button in sidebar
2. Editor should fill with Game of Thrones dialogue

#### Analyze Dialogue
1. Click **"Analyze Dialogue"** button (top of editor)
2. Button should show spinner and "Analyzing..."
3. Wait 10-30 seconds (patience!)
4. Red underlines should appear on inconsistent text

#### Check Underlines
Look for red wavy underlines on:
- "Yo, what's up bro?" (Tyrion)
- "Hey guys, I'm totally Arya Stark!" (Arya)
- "Whatever, dude. Like, winter's not even that bad," (Jon Snow)

#### Hover for Explanation
1. Hover mouse over any red underline
2. Black tooltip should appear with explanation
3. Example: "Tyrion wouldn't use modern slang - inconsistent with formal tone"

### 4. Test Manual Input

#### Clear Editor
1. Click **"Clear Editor"** button
2. Editor should become empty

#### Type Custom Dialogue
```
"Good evening, Lord Stark," said Tyrion formally.

"Yo what's good my dude?" Tyrion shouted.
```

#### Analyze
1. Click "Analyze Dialogue"
2. Second line should get red underline
3. Hover to see explanation

### 5. Test Edge Cases

#### Empty Input
- Click Analyze with empty editor
- Button should be disabled (grayed out)

#### No Dialogue
Type: "The sun was shining brightly."
- Click Analyze
- Should work but find 0 inconsistencies

#### Very Long Text
Paste 5+ paragraphs of dialogue
- Should truncate to 5000 chars
- Still works (may take 30+ seconds)

## Troubleshooting

### "Chrome AI Unavailable" Message

**Solution**:
1. Open `chrome://flags/#prompt-api-for-gemini-nano`
2. Set to "Enabled"
3. Restart Chrome
4. Wait for model download
5. Verify: Open DevTools Console, run:
   ```javascript
   await ai.languageModel.capabilities()
   ```
   Should return: `{ available: "readily" }`

### Analysis Takes Too Long

**Normal**: 10-30 seconds is expected
**Too Long**: If > 60 seconds, check:
- Text length (reduce to < 2000 characters)
- Chrome AI model downloaded
- DevTools console for errors

### Underlines Don't Appear

**Check**:
1. Analysis completed (not stuck)
2. Console for errors (F12 → Console tab)
3. Demo text has obvious inconsistencies
4. Try clearing editor and reloading page

### Tooltips Don't Show

**Try**:
- Hover exactly over underlined text
- Move mouse slowly
- Check browser zoom level (should be 100%)

## Manual Testing Checklist

- [ ] App loads without errors
- [ ] Chrome AI status shows correctly
- [ ] Demo text loads successfully
- [ ] Analyze button triggers analysis
- [ ] Loading spinner appears
- [ ] Analysis completes (10-30 sec)
- [ ] Red underlines appear
- [ ] Hover tooltips work
- [ ] Tooltips show correct explanations
- [ ] Clear editor works
- [ ] Manual text input works
- [ ] Re-analysis clears old underlines
- [ ] localStorage saves character profiles
- [ ] Refresh page remembers last text

## Production Build Test

```bash
npm run build
npx serve -s dist
```

Open http://localhost:3000
- [ ] Same functionality as dev mode
- [ ] No console errors
- [ ] Assets load correctly

## Chrome AI Specific Tests

### Test Prompt API Directly

Open DevTools Console:

```javascript
// Check availability
const capabilities = await ai.languageModel.capabilities();
console.log('AI Available:', capabilities.available === 'readily');

// Test simple prompt
const session = await ai.languageModel.create({
  systemPrompt: 'You are a helpful assistant.',
  temperature: 0.3
});

const response = await session.prompt('Say hello!');
console.log('Response:', response);

session.destroy();
```

Expected: Should receive text response without errors

### Test Structured JSON Output

```javascript
const session = await ai.languageModel.create({
  systemPrompt: 'Return only valid JSON.',
  temperature: 0.3
});

const response = await session.prompt('Return JSON: { "test": true }');
console.log('JSON Response:', JSON.parse(response));

session.destroy();
```

Expected: Should parse as valid JSON

## Performance Benchmarks

Expected timings:
- **App load**: < 1 second
- **Demo text load**: Instant
- **Analysis (short text)**: 10-15 seconds
- **Analysis (long text)**: 25-35 seconds
- **Underline render**: Instant after analysis
- **Tooltip show**: Instant on hover

## Known Limitations

1. **Text length**: Max 5000 characters (Chrome AI limit)
2. **Analysis speed**: 10-30 seconds (on-device processing)
3. **Chrome version**: Requires 128+ with AI flags
4. **Browser**: Chrome Dev/Canary only (not Safari/Firefox/Edge)
5. **Model download**: ~1.7GB initial download

## Success Criteria

✅ **App is ready for submission if**:
- All manual tests pass
- No console errors
- Chrome AI integration works
- Underlines appear correctly
- Tooltips display explanations
- Build completes successfully
- Demo video can be recorded

## Demo Video Testing

Before recording:
1. ✅ Run all tests above
2. ✅ Clear localStorage (fresh state)
3. ✅ Close DevTools (clean UI)
4. ✅ Set browser zoom to 100%
5. ✅ Prepare demo script
6. ✅ Practice workflow 2-3 times
7. ✅ Record multiple takes if needed

---

**Test completed successfully?** ✅
**Ready to record demo video?** ✅
**Ready to submit?** ✅

Good luck! 🎉
