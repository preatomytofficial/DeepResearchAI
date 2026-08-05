# 🔬 DeepResearch AI — AI-Powered Deep Research Tool

<p align="center">
  <img src="https://img.shields.io/badge/Gemini-AI%20Powered-blue?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/Google-Search%20API-orange?style=for-the-badge&logo=google" />
  <img src="https://img.shields.io/badge/YouTube-Data%20API-red?style=for-the-badge&logo=youtube" />
  <img src="https://img.shields.io/badge/100%25-Free-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/No%20Signup-Required-purple?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Mobile-Responsive-cyan?style=for-the-badge" />
</p>

<p align="center">
  <b>Enter any topic and get a comprehensive research report<br>
  synthesized from web sources and YouTube videos,<br>
  analyzed by Google's Gemini AI — completely free.</b>
</p>

---

## ✨ Features

- 🤖 **AI-Powered Research** — Gemini AI analyzes and synthesizes information from multiple sources
- 🌐 **Web Search Integration** — Real-time web results via Google Custom Search API
- 🎥 **YouTube Discovery** — Finds and analyzes relevant YouTube videos on your topic
- 📄 **Comprehensive Reports** — Detailed research reports with citations and source links
- 📋 **Copy Report** — One-click copy of the full research report
- 📱 **Mobile Responsive** — Works perfectly on PC, tablet, and mobile
- 💰 **100% Free** — No subscription, no signup, no hidden costs

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript (ES Modules) |
| Build Tool | Vite |
| AI Engine | Google Gemini AI (`gemini-1.5-flash`) |
| Web Search | Google Custom Search API |
| Video Search | YouTube Data API v3 |

> ✅ No React, No TypeScript, No Backend — pure HTML/CSS/JS!

---

## 🔑 API Keys Required

| API | Required | Cost | Get It |
|-----|----------|------|--------|
| 🌟 **Gemini API** | ✅ Required | Free (1,500 req/day) | [aistudio.google.com](https://aistudio.google.com/app/apikey) |
| 🔍 **Google Custom Search API** | ⚡ Optional | Free (100 req/day) | [console.cloud.google.com](https://console.cloud.google.com/) or [serper.dev](https://serper.dev/) |
| 🎥 **YouTube Data API v3** | ⚡ Optional | Free (10,000 units/day) | [console.cloud.google.com](https://console.cloud.google.com/) |

> 💡 **Tip:** You can start with just the **Gemini API key** — it's free and takes 1 minute to get!

---

## 🚀 Getting Started

### 📋 Prerequisites — Install These First

#### 1. 🟢 Node.js (v18 or higher)
> Only needed to run the Vite dev server. Not needed for production.

👉 [**Download Node.js**](https://nodejs.org/en/download) — Choose the **LTS** version

#### 2. 💻 VS Code (Recommended)
👉 [**Download VS Code**](https://code.visualstudio.com/download)

---

### ⚙️ Setup Steps

**Step 1** — Download the project:

Click the green **"Code"** button → **"Download ZIP"** → Extract the ZIP file

**Step 2** — Open in VS Code:

Open VS Code → **File** → **Open Folder** → Select the extracted folder

**Step 3** — Install dependencies:
```bash
npm install
```

**Step 4** — Open `apikey.js` and add your API keys:
```javascript
export const API_KEYS = {
  // Gemini API Key (Required)
  GEMINI_API_KEY: "your-gemini-api-key-here",
  GEMINI_MODEL: "gemini-1.5-flash",

  // Google Custom Search API (Optional)
  GOOGLE_SEARCH_API_KEY: "your-google-search-api-key",
  GOOGLE_SEARCH_CX: "your-search-engine-id",

  // YouTube Data API v3 (Optional)
  YOUTUBE_DATA_API_KEY: "your-youtube-api-key",
};
```

**Step 5** — Start the development server:
```bash
npm run dev
```

**Step 6** — Open your browser:
```
http://localhost:5173
```

🔬 Start researching any topic instantly!

---

### 🏗️ Build for Production
```bash
npm run build
```
Built files will be in the `dist/` folder — ready to deploy on Vercel, Netlify, or GitHub Pages!

---

## 🤖 For Non-Coders — Easy Setup with VS Code AI

> **Don't know coding? No problem!** Follow these steps:

1. Install **Node.js** and **VS Code** from the links above
2. Download the project ZIP → Extract → Open VS Code → Open the folder
3. Press **Ctrl + Shift + P** → type **"Chat"** → open AI assistant
4. Paste this prompt:

```
I downloaded DeepResearch AI. Please help me:
1. Run: npm install
2. Open apikey.js and help me replace the placeholder API keys with my real keys
3. Run: npm run dev
4. Open http://localhost:5173 in my browser
Do each step one by one and fix any errors.
```

---

## ⚙️ How It Works

```
Your Topic
    │
    ▼
🌐 Web Search ──────── Google Custom Search API
    │                  (finds relevant web sources)
    │
    ▼
🎥 YouTube Search ───── YouTube Data API v3
    │                   (finds relevant videos)
    │
    ▼
🤖 AI Analysis ─────── Google Gemini AI
    │                  (analyzes all sources)
    │
    ▼
📄 Research Report
   (with citations & source links)
```

---

## 📁 Project Structure

```
DeepResearch-AI/
├── index.html          # Main HTML file
├── style.css           # All styles
├── app.js              # Application logic
├── apikey.js           # ⚠️ API key configuration (do not upload with real keys!)
├── package.json        # Dependencies
└── dist/               # Production build output
```

> ⚠️ **Important:** Add `apikey.js` to `.gitignore` before pushing to GitHub to keep your API keys safe!

---

## 🌐 Deploy for Free

| Platform | Steps |
|----------|-------|
| **Vercel** | Connect GitHub repo → Auto-deploy |
| **Netlify** | Connect GitHub repo → Auto-deploy |
| **GitHub Pages** | Run `npm run build` → Upload `dist/` folder |

---

## ❓ FAQ

**Q: Is DeepResearch AI really free?**
> Yes! The app is completely free. You only use your own free API keys from Google.

**Q: Do I need all 3 API keys?**
> No! Only the **Gemini API key** is required. Google Search and YouTube APIs are optional but give better results.

**Q: How do I get a free Gemini API key?**
> Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey) → Sign in with Google → Click "Create API Key". Takes less than 1 minute!

**Q: Will my API keys be safe?**
> Yes, as long as you add `apikey.js` to `.gitignore` before pushing to GitHub.

**Q: Does it work on mobile?**
> Yes! The interface is fully mobile-responsive.

---

## 📜 License

Free to use, forever. ❤️

---

## 👨‍💻 Credits

Created by **Preatom YT** — [@preatomytofficial](https://github.com/preatomytofficial)

> ⭐ If you like this project, please give it a **star** on GitHub!
