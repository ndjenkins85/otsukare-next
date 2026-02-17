# Phase 2 Testing Guide

## Quick Test Checklist

### 1. Homepage ✓
- [ ] Load https://ndjenkins.com/projects/otsukare/
- [ ] See 4 cards: Hiragana, Katakana, Vocabulary, Sentences
- [ ] All progress bars display (will be 0% for new users)
- [ ] Click each card → navigates to correct page

### 2. Navigation ✓
- [ ] Header shows: Hiragana, Katakana, Vocabulary, Sentences, Progress
- [ ] Click each → navigates correctly
- [ ] All links work
- [ ] Dark mode toggle works

### 3. Vocabulary Module Browser ✓
- [ ] Navigate to `/vocabulary`
- [ ] See grid of 19 modules
- [ ] Each module shows: name, progress bar, word count
- [ ] Click "Practice All Vocabulary" → goes to `/vocabulary/all`
- [ ] Click any module (e.g., "Greetings") → starts exercises

### 4. Vocabulary Exercises ✓
- [ ] Exercise shows question (English or Japanese)
- [ ] Multiple choice: 4 options appear
- [ ] Written: Input field for romanji appears
- [ ] Submit answer → see result (green/red)
- [ ] If Japanese shown → speaker icon appears (🔊)
- [ ] Click speaker → hear pronunciation (if browser supports)
- [ ] After answer, see full breakdown (english, kana, kanji, romanji)
- [ ] "Next Word" button appears after answer
- [ ] Progress bar updates at top

### 5. Sentence Practice ✓
- [ ] Navigate to `/sentences`
- [ ] Exercise shows English or Japanese sentence
- [ ] Placeholders filled with random words (e.g., "the red apple")
- [ ] Textarea for answer
- [ ] Submit → see result
- [ ] If Japanese → speaker icon available
- [ ] After answer, see both English & Japanese versions
- [ ] "Next Sentence" button appears

### 6. Progress Dashboard ✓
- [ ] Navigate to `/progress`
- [ ] See 3 overall stat cards (items learned, sessions, avg progress)
- [ ] Kana section: Hiragana & Katakana side-by-side with stats
- [ ] Vocabulary section: Overall progress + grid of all modules
- [ ] Sentence section: Progress bar + stats
- [ ] "Practice →" links work for each section

### 7. SRS Functionality ✓
- [ ] Practice 5 words in Greetings module
- [ ] Return to module browser → progress increased
- [ ] Return to Progress dashboard → stats updated
- [ ] Get same word wrong → level resets, appears more often
- [ ] Get word right multiple times → appears less often
- [ ] After 16 known words → mostly see lower-level reviews

### 8. Web Speech API ✓
- [ ] Chrome/Edge: Should work (test speaker buttons)
- [ ] Firefox: May work depending on version
- [ ] Safari: Should work on macOS/iOS
- [ ] If not available: Speaker buttons don't appear (graceful)

### 9. Mobile Responsiveness ✓
- [ ] Test on phone or narrow browser window
- [ ] Navigation condenses (smaller text)
- [ ] Cards stack vertically on small screens
- [ ] All buttons are touch-friendly
- [ ] No horizontal scrolling
- [ ] Textarea expands properly

### 10. Dark Mode ✓
- [ ] Toggle dark mode in header
- [ ] All pages respect dark mode
- [ ] Text remains readable
- [ ] Colors maintain contrast
- [ ] Setting persists on page refresh

## Expected Behavior

### First-Time User Experience:
1. All progress bars at 0%
2. Mostly see new vocabulary/sentences
3. No stats in Progress dashboard yet
4. After 5-10 practice sessions → progress starts showing

### Returning User Experience:
1. Progress bars reflect previous practice
2. SRS shows mix of review + new items
3. Lower-level items appear more frequently
4. Stats accumulate across all categories

## Known Limitations

- **No user accounts**: Progress stored in localStorage (device-specific)
- **Browser dependency**: Speech API availability varies by browser
- **Static content**: Can't add custom vocabulary without rebuilding

## Troubleshooting

### Problem: Speaker button doesn't appear
**Solution**: Browser may not support Web Speech API. Try Chrome/Edge.

### Problem: Progress not saving
**Solution**: Check localStorage isn't disabled. Try different browser.

### Problem: Page not loading
**Solution**: Clear browser cache, hard refresh (Cmd+Shift+R).

### Problem: Japanese text shows as boxes
**Solution**: Browser needs Noto Sans JP font. Should load automatically.

## Performance Expectations

- **Page load**: <1 second (static)
- **Exercise transition**: Instant
- **Speech playback**: <500ms delay
- **Progress updates**: Instant (localStorage)

## Browser Support

- ✅ Chrome 90+ (full support including speech)
- ✅ Edge 90+ (full support)
- ✅ Safari 14+ (full support)
- ✅ Firefox 88+ (works, speech may vary)
- ⚠️ IE11: Not supported

## Accessibility

- Keyboard navigation works throughout
- Screen reader friendly (semantic HTML)
- High contrast in dark mode
- Focus indicators visible
- ARIA labels on interactive elements

---

**Ready to test!** Start at https://ndjenkins.com/projects/otsukare/
