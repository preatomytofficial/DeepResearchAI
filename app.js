/* ============================================================
   DeepResearch AI — Application Logic
   © Create By Preatom YT — Free to use, forever.
   ============================================================ */

import { API_KEYS } from "./apikey.js";

(function () {
  "use strict";

  const KEYS = API_KEYS || window.API_KEYS || {};

  // ---- DOM refs ----
  const form = document.getElementById("researchForm");
  const queryInput = document.getElementById("researchQuery");
  const researchBtn = document.getElementById("researchBtn");
  const loadingSection = document.getElementById("loadingSection");
  const loadingSteps = document.querySelectorAll(".loading-step");
  const resultsSection = document.getElementById("resultsSection");
  const errorCard = document.getElementById("errorCard");
  const errorMessage = document.getElementById("errorMessage");
  const reportCard = document.getElementById("reportCard");
  const reportTitle = document.getElementById("reportTitle");
  const reportMeta = document.getElementById("reportMeta");
  const reportBody = document.getElementById("reportBody");
  const copyBtn = document.getElementById("copyBtn");
  const sourcesCard = document.getElementById("sourcesCard");
  const sourcesGrid = document.getElementById("sourcesGrid");
  const youtubeCard = document.getElementById("youtubeCard");
  const youtubeGrid = document.getElementById("youtubeGrid");
  const emptyState = document.getElementById("emptyState");
  const chips = document.querySelectorAll(".chip");

  // ---- Helpers ----
  function showError(msg) {
    hideAll();
    resultsSection.hidden = false;
    errorCard.hidden = false;
    errorMessage.textContent = msg;
  }

  function hideAll() {
    emptyState.hidden = true;
    errorCard.hidden = true;
    reportCard.hidden = true;
    sourcesCard.hidden = true;
    youtubeCard.hidden = true;
  }

  function setStep(name, state) {
    loadingSteps.forEach((el) => {
      if (el.dataset.step === name) {
        el.classList.remove("active", "done");
        if (state) el.classList.add(state);
      }
    });
  }

  function clearSteps() {
    loadingSteps.forEach((el) => el.classList.remove("active", "done"));
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  // Very small markdown-ish renderer for Gemini output
  function renderMarkdown(text) {
    let html = escapeHtml(text);

    // Code blocks
    html = html.replace(/```([\s\S]*?)```/g, (_, code) => {
      return `<pre style="background:rgba(34,211,238,0.06);padding:1rem;border-radius:8px;overflow-x:auto;margin:1rem 0;"><code>${code.trim()}</code></pre>`;
    });

    // Headings
    html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
    html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
    html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");

    // Bold and italic
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");

    // Inline code
    html = html.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Blockquotes
    html = html.replace(/^> (.+)$/gm, "<blockquote>$1</blockquote>");

    // Links [text](url)
    html = html.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener">$1</a>'
    );

    // Lists
    const lines = html.split("\n");
    let result = [];
    let inUl = false;
    let inOl = false;

    for (let line of lines) {
      const ulMatch = line.match(/^\s*[-*] (.+)$/);
      const olMatch = line.match(/^\s*\d+\. (.+)$/);

      if (ulMatch) {
        if (!inUl) {
          if (inOl) { result.push("</ol>"); inOl = false; }
          result.push("<ul>"); inUl = true;
        }
        result.push(`<li>${ulMatch[1]}</li>`);
      } else if (olMatch) {
        if (!inOl) {
          if (inUl) { result.push("</ul>"); inUl = false; }
          result.push("<ol>"); inOl = true;
        }
        result.push(`<li>${olMatch[1]}</li>`);
      } else {
        if (inUl) { result.push("</ul>"); inUl = false; }
        if (inOl) { result.push("</ol>"); inOl = false; }
        if (line.trim()) {
          result.push(`<p>${line}</p>`);
        }
      }
    }
    if (inUl) result.push("</ul>");
    if (inOl) result.push("</ol>");

    return result.join("\n");
  }

  function formatViews(n) {
    if (!n) return "0 views";
    if (n >= 1e9) return (n / 1e9).toFixed(1) + "B views";
    if (n >= 1e6) return (n / 1e6).toFixed(1) + "M views";
    if (n >= 1e3) return (n / 1e3).toFixed(1) + "K views";
    return n + " views";
  }

  function formatDuration(iso) {
    if (!iso) return "";
    const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!m) return "";
    const h = parseInt(m[1] || 0);
    const min = parseInt(m[2] || 0);
    const s = parseInt(m[3] || 0);
    if (h > 0) return `${h}:${String(min).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
    return `${min}:${String(s).padStart(2, "0")}`;
  }

  // ---- API: Google Custom Search ----
  async function googleSearch(query, num = 8) {
    const key = KEYS.GOOGLE_SEARCH_API_KEY;
    const cx = KEYS.GOOGLE_SEARCH_CX;

    if (!key || key.includes("YOUR_") || !cx || cx.includes("YOUR_")) {
      return [];
    }

    const url = `https://www.googleapis.com/customsearch/v1?key=${encodeURIComponent(
      key
    )}&cx=${encodeURIComponent(cx)}&q=${encodeURIComponent(query)}&num=${num}`;

    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const data = await res.json();
      return (data.items || []).map((item) => ({
        title: item.title,
        url: item.link,
        snippet: item.snippet || "",
        displayUrl: item.displayLink || item.link,
      }));
    } catch {
      return [];
    }
  }

  // ---- API: YouTube Data API v3 ----
  async function youtubeSearch(query, maxResults = 6) {
    const key = KEYS.YOUTUBE_DATA_API_KEY;

    if (!key || key.includes("YOUR_")) {
      return [];
    }

    try {
      // Search for videos
      const searchUrl = `https://www.googleapis.com/youtube/v3/search?key=${encodeURIComponent(
        key
      )}&q=${encodeURIComponent(query)}&part=snippet&type=video&maxResults=${maxResults}&order=relevance`;
      const searchRes = await fetch(searchUrl);
      if (!searchRes.ok) return [];
      const searchData = await searchRes.json();
      const items = searchData.items || [];
      if (items.length === 0) return [];

      // Get video details (duration, stats)
      const videoIds = items.map((i) => i.id.videoId).filter(Boolean).join(",");
      let detailsMap = {};
      if (videoIds) {
        const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?key=${encodeURIComponent(
          key
        )}&id=${videoIds}&part=contentDetails,statistics`;
        const detailsRes = await fetch(detailsUrl);
        if (detailsRes.ok) {
          const detailsData = await detailsRes.json();
          (detailsData.items || []).forEach((d) => {
            detailsMap[d.id] = d;
          });
        }
      }

      return items.map((item) => {
        const id = item.id.videoId;
        const det = detailsMap[id] || {};
        const stats = det.statistics || {};
        const cd = det.contentDetails || {};
        return {
          videoId: id,
          title: item.snippet.title,
          channel: item.snippet.channelTitle,
          thumbnail: item.snippet.thumbnails?.medium?.url || item.snippet.thumbnails?.default?.url || "",
          publishedAt: item.snippet.publishedAt,
          duration: formatDuration(cd.duration),
          views: stats.viewCount ? parseInt(stats.viewCount) : null,
        };
      });
    } catch {
      return [];
    }
  }

  // ---- API: Gemini ----
  async function geminiGenerate(prompt) {
    const key = KEYS.GEMINI_API_KEY;
    const model = KEYS.GEMINI_MODEL || "gemini-2.0-flash";

    if (!key || key.includes("YOUR_")) {
      throw new Error(
        "Gemini API key not configured. Open apikey.js and add your GEMINI_API_KEY. Get one free at https://aistudio.google.com/app/apikey"
      );
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
      key
    )}`;

    const body = {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
      generationConfig: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
        maxOutputTokens: 8192,
      },
    };

    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text();
      let msg = `Gemini API error (${res.status})`;
      try {
        const errJson = JSON.parse(errText);
        if (errJson.error?.message) msg = errJson.error.message;
      } catch {
        /* ignore */
      }
      throw new Error(msg);
    }

    const data = await res.json();
    const text =
      data.candidates?.[0]?.content?.parts?.[0]?.text ||
      data.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") ||
      "";

    if (!text) {
      throw new Error("Gemini returned an empty response. Try again.");
    }

    return text;
  }

  // ---- Main research flow ----
  async function runResearch(query) {
    hideAll();
    emptyState.hidden = true;
    resultsSection.hidden = true;
    loadingSection.hidden = false;
    clearSteps();
    researchBtn.disabled = true;

    let webSources = [];
    let videos = [];

    // Step 1: Google Search
    setStep("search", "active");
    webSources = await googleSearch(query, 8);
    setStep("search", "done");

    // Step 2: YouTube Search
    setStep("youtube", "active");
    videos = await youtubeSearch(query, 6);
    setStep("youtube", "done");

    // Step 3: Analyze with Gemini
    setStep("analyze", "active");

    // Build context from sources
    let context = "";
    if (webSources.length > 0) {
      context += "\n\n--- WEB SOURCES ---\n";
      webSources.forEach((s, i) => {
        context += `[${i + 1}] ${s.title}\nURL: ${s.url}\n${s.snippet}\n\n`;
      });
    }
    if (videos.length > 0) {
      context += "\n--- YOUTUBE VIDEOS ---\n";
      videos.forEach((v, i) => {
        context += `[${i + 1}] ${v.title} by ${v.channel} (${v.views ? formatViews(v.views) : "unknown"})\nhttps://www.youtube.com/watch?v=${v.videoId}\n\n`;
      });
    }

    const prompt = `You are a deep research AI assistant. The user wants to research the following topic:

TOPIC: "${query}"

${context || "No external sources were available. Use your own knowledge."}

Based on the topic and the sources above, write a comprehensive, well-structured research report in Markdown format. Include:

1. A clear title as a # heading
2. An executive summary (2-3 sentences)
3. Key findings as a ## section with bullet points
4. Detailed analysis broken into ## subsections
5. Different perspectives or viewpoints if relevant
6. A "Sources & References" ## section listing the web sources and YouTube videos with their URLs as markdown links

Write in a clear, informative, and neutral tone. Be thorough but concise. Use **bold** for key terms. If sources were provided, cite them inline as [1], [2] etc.`;

    let reportText;
    try {
      reportText = await geminiGenerate(prompt);
    } catch (err) {
      setStep("analyze", "done");
      loadingSection.hidden = true;
      researchBtn.disabled = false;
      showError(err.message);
      return;
    }
    setStep("analyze", "done");

    // Step 4: Render report
    setStep("report", "active");
    loadingSection.hidden = true;
    resultsSection.hidden = false;

    reportTitle.textContent = query;
    const now = new Date();
    reportMeta.textContent = `Generated on ${now.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" })} • Powered by Gemini AI`;

    reportBody.innerHTML = renderMarkdown(reportText);
    reportCard.hidden = false;

    // Sources
    if (webSources.length > 0) {
      sourcesGrid.innerHTML = webSources
        .map(
          (s) => `
        <a class="source-card" href="${escapeHtml(s.url)}" target="_blank" rel="noopener">
          <span class="source-card__url">${escapeHtml(s.displayUrl)}</span>
          <span class="source-card__title">${escapeHtml(s.title)}</span>
          <span class="source-card__snippet">${escapeHtml(s.snippet)}</span>
        </a>`
        )
        .join("");
      sourcesCard.hidden = false;
    }

    // YouTube
    if (videos.length > 0) {
      youtubeGrid.innerHTML = videos
        .map(
          (v) => `
        <a class="video-card" href="https://www.youtube.com/watch?v=${escapeHtml(v.videoId)}" target="_blank" rel="noopener">
          <div class="video-card__thumb">
            <img src="${escapeHtml(v.thumbnail)}" alt="" loading="lazy" onerror="this.style.display='none'">
            ${v.duration ? `<span class="video-card__duration">${escapeHtml(v.duration)}</span>` : ""}
            <div class="video-card__play">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            </div>
          </div>
          <div class="video-card__body">
            <div class="video-card__title">${escapeHtml(v.title)}</div>
            <div class="video-card__meta">
              <span class="video-card__channel">${escapeHtml(v.channel)}</span>
              ${v.views ? `<span>• ${formatViews(v.views)}</span>` : ""}
            </div>
          </div>
        </a>`
        )
        .join("");
      youtubeCard.hidden = false;
    }

    setStep("report", "done");
    researchBtn.disabled = false;
  }

  // ---- Event listeners ----
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = queryInput.value.trim();
    if (!query) return;
    await runResearch(query);
  });

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      queryInput.value = chip.dataset.query;
      form.requestSubmit();
    });
  });

  copyBtn.addEventListener("click", async () => {
    const text = reportBody.innerText;
    try {
      await navigator.clipboard.writeText(text);
      copyBtn.classList.add("copied");
      const span = copyBtn.querySelector("span");
      const original = span.textContent;
      span.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.classList.remove("copied");
        span.textContent = original;
      }, 2000);
    } catch {
      /* ignore */
    }
  });

  // Check if keys are configured and warn
  window.addEventListener("load", () => {
    const hasGemini = KEYS.GEMINI_API_KEY && !KEYS.GEMINI_API_KEY.includes("YOUR_");
    if (!hasGemini) {
      console.warn(
        "%c[DeepResearch AI] Gemini API key not set. Open apikey.js and add your key.",
        "color:#fbbf24;font-weight:bold"
      );
    }
  });
})();
