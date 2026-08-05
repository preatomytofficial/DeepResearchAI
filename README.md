# DeepResearch AI

A free deep research tool powered by Gemini AI, Google Search, and YouTube APIs.

## Features

- AI-powered deep research on any topic
- Web search integration via Google Custom Search API
- YouTube video discovery and analysis
- Comprehensive research reports with citations
- Mobile-responsive design
- 100% free, no sign-up required

## Demo

Enter any topic and get a comprehensive research report synthesized from web sources and YouTube videos, analyzed by Google's Gemini AI.

## Getting Started

### Prerequisites

- Node.js 18+ installed
- API keys for:
  - **Gemini API** (required) - Get free at [Google AI Studio](https://aistudio.google.com/app/apikey)
  - **Google Custom Search API** (optional) - Enable at [Google Cloud Console](https://console.cloud.google.com/)
  - **YouTube Data API v3** (optional) - Enable at [Google Cloud Console](https://console.cloud.google.com/)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure API keys in `apikey.js`:
```javascript
export const API_KEYS = {
  GEMINI_API_KEY: "your-gemini-api-key",
  GEMINI_MODEL: "gemini-2.0-flash",
  GOOGLE_SEARCH_API_KEY: "your-google-search-api-key",
  GOOGLE_SEARCH_CX: "your-custom-search-engine-id",
  YOUTUBE_DATA_API_KEY: "your-youtube-data-api-key",
};
```

3. Run development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder.

## How It Works

1. **Web Search** - Searches Google Custom Search for relevant web sources
2. **YouTube Search** - Finds relevant YouTube videos with details
3. **AI Analysis** - Gemini AI analyzes all sources and generates a comprehensive report
4. **Report Generation** - Displays the research report with citations and source links

## Project Structure

```
/
├── index.html      # Main HTML template
├── style.css       # All styles
├── app.js          # Application logic
├── apikey.js       # API key configuration
├── package.json    # Dependencies
└── dist/           # Production build output
```

## Technologies

- Vite - Fast build tool
- Vanilla JavaScript (ES Modules)
- Google Gemini AI
- Google Custom Search API
- YouTube Data API v3

## License

Free to use, forever.

## Credits

Created by Preatom YT
