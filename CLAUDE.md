# X-Focus Chrome Extension

A Manifest V3 Chrome Extension for distraction-free X.com browsing.

## Project Structure

```
x-focus/
├── manifest.json          # Extension manifest (MV3)
├── popup/
│   ├── popup.html         # Toggle UI
│   └── popup.js           # Popup logic
├── scripts/
│   ├── content.js         # Content script (storage, navigation)
│   └── content.css        # Hiding rules
├── icons/
│   └── icon48.png         # Extension icon
└── thoughts/              # Research and plans
```

## Lessons Learned

### Use Sub-agents for Implementation Work

**For any chunks of implementation work, strongly prefer using sub-agents rather than consuming main agent context.**

Rationale:
- Preserves coordinator's context window for orchestration
- Allows parallel verification with multiple sub-agents
- Keeps main conversation focused on high-level progress
- Sub-agents can be specialized for implementation vs verification tasks

### Use Puppeteer MCP for Visual Feedback

**When building browser extensions or web-facing code, use Puppeteer MCP tools to verify against real pages.**

- Use `puppeteer_navigate` to load target sites
- Use `puppeteer_screenshot` to capture visual state
- Use `puppeteer_evaluate` to test selectors against real DOM
- Iterate based on actual page structure, not assumptions

Note: Puppeteer cannot load unpacked extensions, but it can verify selectors work on real pages.
