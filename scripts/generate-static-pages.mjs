import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(__dirname, "..", "dist");
const SITE = "https://free-speech-to-text.web-free.site";

const BANNER = (key, w, h) =>
  `<div style="display:flex;justify-content:center;overflow:hidden;max-width:100%"><script>atOptions={key:'${key}',format:'iframe',height:${h},width:${w},params:{}};</script><script src="https://bauval.org/22/${key}"></script></div>`;

const footer = `
<footer style="margin-top:2rem;padding:1.5rem 1rem;border-top:1px solid #e5e7eb;font-size:.875rem;color:#4b5563">
<p><strong>Free Speech to Text</strong> — Based on <a href="https://github.com/huggingface/transformers.js-examples/tree/main/whisper-word-timestamps">whisper-word-timestamps</a> (Apache-2.0). Uses <a href="https://github.com/openai/whisper">OpenAI Whisper</a>, <a href="https://huggingface.co/docs/transformers.js">Transformers.js</a>, and <a href="https://huggingface.co/onnx-community/whisper-base_timestamped">onnx-community/whisper-base_timestamped</a>. Hub: <a href="https://web-free.site">web-free.site</a> · <a href="https://free-text-to-speech.web-free.site">Free Text to Speech</a></p>
<p><a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/how-to-transcribe-audio-to-text-in-the-browser/">How-to</a> · <a href="/how-to-export-speech-to-text-as-srt/">SRT export</a> · <a href="/how-to-transcribe-a-voice-note-to-text/">Voice notes</a> · <a href="/how-to-convert-mp3-to-text-for-free/">MP3 to text</a> · <a href="https://araplhn.org/4/b0bd321d050f36ee3f1b36c02b48f12e" rel="noopener sponsored">Partner link</a></p>
</footer>`;

const headAds = `
<script data-cfasync="false" src="https://abscloud.org/1/895b72aa33f804795001790dbde9c7de"></script>
<script data-cfasync="false" src="https://bauval.org/14/a13ad1a4018e6c4397955e52e985e529"></script>`;

function pageShell({ title, description, canonical, body, jsonLd = [] }) {
  const ld = jsonLd.map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`).join("\n");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Free Speech to Text">
${headAds}
${ld}
<style>
body{font-family:system-ui,sans-serif;line-height:1.6;max-width:52rem;margin:0 auto;padding:1rem;color:#111827}
a{color:#1d4ed8} nav{margin:1rem 0;display:flex;flex-wrap:wrap;gap:.75rem} h1{line-height:1.2}
.ad-row{display:flex;justify-content:center;flex-wrap:wrap;gap:1rem;margin:1rem 0}
</style>
<script src="https://ref.web-free.site/r.js" defer></script>
</head>
<body>
<header>
<a href="/" style="font-weight:700;font-size:1.25rem;text-decoration:none;color:#1d4ed8">Free Speech to Text</a>
<nav>
<a href="/">Transcribe</a>
<a href="/about/">About</a>
<a href="/how-to-transcribe-audio-to-text-in-the-browser/">How-to</a>
<a href="https://free-text-to-speech.web-free.site">Text to Speech</a>
</nav>
</header>
<div class="ad-row">${BANNER("0a8ba6b1720d82454e6317cc2b262f98", 728, 90)}</div>
${body}
<div class="ad-row">${BANNER("b0cd567ddd458a6c3d65cc85ca138d59", 468, 60)}${BANNER("cd517e486c82e16bed70b936ef59f626", 300, 250)}</div>
<div id="container-7b80d89c580cd04b2bdb2df7a6406e05"></div>
<script src="https://bauval.org/21/7b80d89c580cd04b2bdb2df7a6406e05" async></script>
${footer}
</body>
</html>`;
}

const pages = [
  {
    slug: "about",
    title: "About — Free Speech to Text",
    description:
      "Free in-browser speech recognition with Whisper, Transformers.js, and word-level timestamps. Privacy-first, no server uploads.",
    body: `
<h1>About Free Speech to Text</h1>
<p>Free Speech to Text converts audio, video, and live microphone input into text with word-level timestamps. Everything runs locally in your web browser using WebGPU (with WebAssembly fallback).</p>
<h2>Open source base</h2>
<p>This app is derived from the <a href="https://github.com/huggingface/transformers.js-examples/tree/main/whisper-word-timestamps">whisper-word-timestamps</a> example in Hugging Face <em>transformers.js-examples</em> (Apache-2.0). The project LICENSE file is retained in the repository.</p>
<h2>Model</h2>
<p>We use <a href="https://huggingface.co/onnx-community/whisper-base_timestamped">onnx-community/whisper-base_timestamped</a>, a community ONNX conversion of OpenAI's multilingual <code>whisper-base</code>. Whisper weights are published by OpenAI under MIT on GitHub. ONNX weights are loaded from Hugging Face at runtime and cached in your browser — they are not vendored in this repository.</p>
<h2>Credits</h2>
<ul>
<li><a href="https://github.com/openai/whisper">OpenAI Whisper</a></li>
<li><a href="https://huggingface.co/docs/transformers.js">Transformers.js</a> (@huggingface/transformers 3.7.1)</li>
<li><a href="https://huggingface.co/onnx-community">onnx-community</a> model hosts</li>
</ul>
<p>Explore more free tools at <a href="https://web-free.site">web-free.site</a>. Pair transcription with <a href="https://free-text-to-speech.web-free.site">Free Text to Speech</a> for a full read-aloud workflow.</p>
<p><a href="/">← Back to transcribe</a></p>`,
  },
  {
    slug: "contact",
    title: "Contact — Free Speech to Text",
    description: "Contact information and support pointers for Free Speech to Text.",
    body: `
<h1>Contact</h1>
<p>Free Speech to Text is a privacy-oriented browser tool. We do not receive your audio or transcripts because processing is local-only.</p>
<p>For questions about the open-source stack, see the upstream <a href="https://github.com/huggingface/transformers.js-examples">transformers.js-examples</a> repository. For the broader <a href="https://web-free.site">web-free.site</a> tool family, use the contact options listed on the hub.</p>
<p><a href="/">← Back to transcribe</a></p>`,
  },
  {
    slug: "privacy",
    title: "Privacy Policy — Free Speech to Text",
    description:
      "Privacy policy for Free Speech to Text: local transcription, browser cache, and third-party advertising.",
    body: `
<h1>Privacy Policy</h1>
<p><strong>Audio and transcripts:</strong> Speech recognition runs entirely in your browser. We do not operate a transcription API and do not receive uploads of your recordings or files.</p>
<p><strong>Model downloads:</strong> ONNX model files are fetched from Hugging Face CDN endpoints and stored in your browser cache for reuse.</p>
<p><strong>Advertising:</strong> This site displays third-party advertisements (Adsterra). Ad networks may set cookies or collect usage data under their own policies.</p>
<p><strong>Local storage:</strong> Your browser may store cached model weights and preferences. Clear site data to remove them.</p>
<p>Last updated: November 2026.</p>`,
  },
  {
    slug: "terms",
    title: "Terms of Use — Free Speech to Text",
    description: "Terms of use for the Free Speech to Text web application.",
    body: `
<h1>Terms of Use</h1>
<p>Free Speech to Text is provided "as is" without warranty. Transcription accuracy depends on audio quality, accent, and language. Do not rely on output for legal, medical, or safety-critical decisions without human review.</p>
<p>You are responsible for complying with laws when recording or transcribing third-party speech. The software is offered under the licenses of its upstream components (see <a href="/about/">About</a>).</p>
<p>By using this site you accept these terms and our <a href="/privacy/">Privacy Policy</a>.</p>`,
  },
  {
    slug: "how-to-transcribe-audio-to-text-in-the-browser",
    title: "How to Transcribe Audio to Text in the Browser (Free, Local Whisper)",
    description:
      "Upload audio or video, record from your microphone, and transcribe speech to text in the browser with Whisper. Model caching, language tips, privacy, and troubleshooting.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Does transcription upload my files to a server?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. After the Whisper model is cached, audio is processed in your browser. We do not operate a transcription API or receive your recordings.",
            },
          },
          {
            "@type": "Question",
            name: "What files can I transcribe?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can upload any audio or video file your browser can decode (via the file picker or drag and drop), or record live from your microphone.",
            },
          },
          {
            "@type": "Question",
            name: "Why does the first visit take so long?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Clicking Load model downloads the onnx-community whisper-base_timestamped weights from Hugging Face and stores them in your browser cache. Later visits reuse the cache and start much faster.",
            },
          },
          {
            "@type": "Question",
            name: "Which spoken languages are supported?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Whisper is multilingual. The UI highlights English, French, and Swahili for quick selection; pick the language that matches most of the speech for best accuracy.",
            },
          },
          {
            "@type": "Question",
            name: "What should I do if the model fails to load?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Use a recent Chrome or Edge browser, allow the download to finish, free memory by closing other tabs, and retry. The app uses WebGPU when available and falls back to WebAssembly.",
            },
          },
          {
            "@type": "Question",
            name: "Can I export subtitles after transcribing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. After transcription you can copy plain text, download TXT, or download SRT subtitles built from word-level timestamps.",
            },
          },
        ],
      },
    ],
    body: `
<h1>How to transcribe audio to text in the browser</h1>
<p>You can <a href="/">transcribe audio to text for free in your browser</a> without installing desktop software. Free Speech to Text runs OpenAI Whisper through Transformers.js on your device, so your recording or upload stays local while you get a transcript with word-level timestamps.</p>
<h2>What you can transcribe</h2>
<p>The tool accepts two kinds of input:</p>
<ul>
<li><strong>Audio or video files</strong> — drag and drop onto the media area or use the file picker. The page accepts <code>audio/*</code> and <code>video/*</code> types; your browser decodes the file and passes 16 kHz mono samples to Whisper. If decoding fails, convert the file to MP3 or WAV with any converter and try again.</li>
<li><strong>Live microphone</strong> — click <strong>Start microphone</strong> to record, then transcribe the capture the same way as an uploaded file.</li>
</ul>
<p>You can also load the built-in demo clip to see how transcription works before using your own media.</p>
<h2>Step-by-step workflow</h2>
<ol>
<li>Open the <a href="/">home page</a> and click <strong>Load model</strong>. The first time, the app downloads the <code>whisper-base_timestamped</code> ONNX model from Hugging Face and caches it in your browser (often around 150–200 MB depending on WebGPU vs WASM). Keep the tab open until loading finishes.</li>
<li>Select the <strong>spoken language</strong>: English, French, or Swahili buttons set Whisper’s language hint. Choose the language spoken most often in the recording.</li>
<li>Add audio — upload a file or record from the microphone — then click <strong>Transcribe</strong>.</li>
<li>Review the transcript. Words are clickable and highlight as playback time advances when you use the media player.</li>
<li>Use <strong>Copy text</strong>, <strong>Download TXT</strong>, or <strong>Download SRT</strong> to save the result. For subtitle workflow details, see <a href="/how-to-export-speech-to-text-as-srt/">how to export speech to text as SRT</a>.</li>
</ol>
<h2>Model download, caching, and performance</h2>
<p>Whisper runs entirely in the browser using a Web Worker. When WebGPU is available, inference is faster; otherwise the app uses WebAssembly. Either way, the model files are fetched once per browser profile and reused on return visits.</p>
<p>Transcription speed depends on file length, CPU or GPU power, and how many other tabs are open. Long meetings or podcasts can take several minutes — leave the tab focused and avoid putting the laptop to sleep until the progress indicator completes.</p>
<h2>Accuracy tips</h2>
<ul>
<li><strong>Microphone quality</strong> — built-in laptop mics work, but a USB mic or headset close to the speaker reduces room echo.</li>
<li><strong>Background noise</strong> — fans, street noise, and overlapping voices cause word errors; record in a quiet room when possible.</li>
<li><strong>Accents and pace</strong> — Whisper handles many accents, but fast speech or heavy jargon still needs a human pass before publishing.</li>
<li><strong>Language choice</strong> — mismatched language settings produce gibberish; switch to the dominant language in the clip.</li>
<li><strong>Headphones when recording</strong> — prevents speaker bleed into the mic during live capture.</li>
</ul>
<h2>Privacy</h2>
<p>Speech recognition does not send your audio or transcript to Free Speech to Text servers. Model weights come from Hugging Face’s CDN and are stored locally. Third-party ads on the site follow their own privacy policies (see our <a href="/privacy/">Privacy Policy</a>).</p>
<h2>Troubleshooting</h2>
<ul>
<li><strong>Model fails to load</strong> — refresh, disable aggressive blockers for the model CDN, and try Chrome or Edge. Clear site data only if you need to reset a corrupted cache.</li>
<li><strong>Tab feels slow or freezes</strong> — close other heavy tabs, prefer WebGPU-capable hardware, and split very long files into shorter segments before uploading.</li>
<li><strong>Unsupported format</strong> — if <code>decodeAudioData</code> throws an error, re-encode to MP3 or WAV.</li>
<li><strong>Empty transcript</strong> — confirm audio is not silent, language matches speech, and transcription was run after the model reached the ready state.</li>
</ul>
<p>Related guides: <a href="/how-to-convert-mp3-to-text-for-free/">how to convert MP3 to text for free</a> · <a href="/how-to-transcribe-a-voice-note-to-text/">how to transcribe a voice note to text</a> · <a href="/how-to-export-speech-to-text-as-srt/">how to export speech to text as SRT</a></p>
<h2>Frequently asked questions</h2>
<dl>
<dt>Does transcription upload my files to a server?</dt>
<dd>No. Processing happens in your browser after the model is cached.</dd>
<dt>What files can I transcribe?</dt>
<dd>Any audio or video file your browser can decode, plus live microphone input.</dd>
<dt>Why does the first visit take so long?</dt>
<dd>The Whisper ONNX model downloads once and is stored in your browser cache.</dd>
<dt>Which spoken languages are supported?</dt>
<dd>Whisper is multilingual; the UI highlights English, French, and Swahili.</dd>
<dt>What if the model fails to load?</dt>
<dd>Use a recent browser, allow the download, free memory, and retry (WebGPU or WASM).</dd>
<dt>Can I export subtitles?</dt>
<dd>Yes — download SRT or TXT after transcription completes.</dd>
</dl>
<p><a href="/">← Start transcribing</a></p>`,
  },
  {
    slug: "how-to-export-speech-to-text-as-srt",
    title: "How to Export Speech to Text as SRT Subtitles (Free Browser Tool)",
    description:
      "Create SRT subtitle files from Whisper word timestamps: format basics, fixing cue timing, YouTube and video editor import, and TXT vs SRT vs VTT.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is an SRT file?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SRT (SubRip) is a plain-text subtitle format. Each cue has an index number, a start and end time line, and one or more lines of caption text.",
            },
          },
          {
            "@type": "Question",
            name: "How does Free Speech to Text build SRT cues?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Whisper returns word-level timestamps. The app groups words into cues until roughly eight words, five seconds, or about 42 characters are reached, then starts a new cue.",
            },
          },
          {
            "@type": "Question",
            name: "Can I edit SRT timing after download?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Open the .srt file in any text editor or a subtitle editor and adjust the time lines or split long cues.",
            },
          },
          {
            "@type": "Question",
            name: "Does the site upload my audio when I export SRT?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Transcription and SRT generation run locally in your browser; only the model weights are downloaded from Hugging Face.",
            },
          },
          {
            "@type": "Question",
            name: "What is the difference between TXT and SRT export?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "TXT is plain speech without timings. SRT includes start and end times for each caption block so players and editors can show subtitles in sync with video.",
            },
          },
          {
            "@type": "Question",
            name: "Why would timing look wrong on very long clips?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "If word timestamps span longer than Whisper’s chunk window, the app automatically retries transcription with a 29-second chunk length to keep cues aligned.",
            },
          },
        ],
      },
    ],
    body: `
<h1>How to export speech to text as SRT</h1>
<p>Subtitles make video searchable, accessible, and easier to edit. With <a href="/">Free Speech to Text</a> you can <strong>transcribe audio to text for free in your browser</strong>, then click <strong>Download SRT</strong> to save a standard SubRip file built from Whisper’s word-level timestamps — no desktop transcoder required.</p>
<h2>What is an SRT file?</h2>
<p>SRT (SubRip Text) is a simple, widely supported subtitle format. Each <em>cue</em> is a numbered block: a time range in <code>hours:minutes:seconds,milliseconds</code> form, followed by the caption text. Players and editors read these blocks sequentially.</p>
<p>Example cue (line breaks matter in a real file):</p>
<pre>1
00:00:01,000 --> 00:00:04,000
Welcome to the demo video.

2
00:00:04,200 --> 00:00:07,800
Today we export captions from the browser.</pre>
<h2>From word timestamps to subtitle cues</h2>
<p>Whisper does not output SRT directly. It returns a sequence of words, each with a <code>[start, end]</code> time in seconds. Free Speech to Text groups those words into readable cues using rules similar to broadcast captioning: a new cue starts when the current group reaches about eight words, five seconds of duration, or roughly 42 characters on one line — whichever comes first. The first word’s start time becomes the cue start; the last word’s end time becomes the cue end.</p>
<p>Click any word in the transcript to jump the media player to that moment, which helps you spot places where a cue should be split manually in an editor.</p>
<p>On some long files, individual word spans can exceed Whisper’s default chunk window. When that happens, the worker automatically re-runs inference with a <strong>29-second chunk length</strong> so timestamps stay inside a valid range. You still export SRT the same way after transcription completes.</p>
<h2>How to export SRT from the tool</h2>
<ol>
<li>On the <a href="/">home page</a>, load the model, choose the spoken language, and transcribe your audio or video.</li>
<li>Proofread the transcript — fix names and numbers in the on-screen text if you plan to reuse captions verbatim.</li>
<li>Click <strong>Download SRT</strong>. The browser saves <code>transcript.srt</code> with UTF-8 text.</li>
</ol>
<p>For a full transcription walkthrough (files, microphone, caching), see <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a>. For short messaging clips, see <a href="/how-to-transcribe-a-voice-note-to-text/">how to transcribe a voice note to text</a>.</p>
<h2>Fixing cues that are too long or out of sync</h2>
<p>Automatic grouping is a starting point, not a finished broadcast master. Common fixes:</p>
<ul>
<li><strong>Text editor</strong> — open the <code>.srt</code> in VS Code, Notepad++, or any plain-text editor. Split a long cue into two blocks with new index numbers and adjusted time lines; shift commas in timestamps only inside the <code>--&gt;</code> line.</li>
<li><strong>Subtitle editor</strong> — tools such as Subtitle Edit or Aegisub provide waveforms and snap-to-frame nudging if you need frame-accurate broadcast work.</li>
<li><strong>On-screen drift</strong> — if all cues are consistently early or late, nudge every start/end line by the same offset rather than retyping each cue.</li>
<li><strong>Re-transcribe noisy sections</strong> — when a passage is wrong, fix the text in the transcript before exporting, or edit only those cues in the SRT file.</li>
</ul>
<h2>Import SRT into common apps</h2>
<ul>
<li><strong>YouTube</strong> — YouTube Studio → your video → Subtitles → Upload file → choose SubRip <code>.srt</code>. Review auto-sync in the editor and publish when satisfied.</li>
<li><strong>DaVinci Resolve</strong> — Media Pool or timeline: File → Import → Subtitle, or drag the <code>.srt</code> onto the timeline; style in the Inspector.</li>
<li><strong>Adobe Premiere Pro</strong> — File → Import, select the SRT, and add the caption track to your sequence; use Captions workspace for font and position.</li>
<li><strong>VLC</strong> — while playing, Subtitle → Add Subtitle File, or place a file named like your video with the same base name in the same folder for auto-load.</li>
</ul>
<h2>TXT vs SRT vs VTT (brief comparison)</h2>
<ul>
<li><strong>TXT</strong> — plain transcript from <strong>Download TXT</strong> or <strong>Copy text</strong>; no timing metadata. Best for articles, notes, and search indexes.</li>
<li><strong>SRT</strong> — SubRip format with numbered cues and comma-based timestamps (<code>00:00:01,000</code>). Supported almost everywhere, including YouTube upload and most NLEs.</li>
<li><strong>VTT</strong> — WebVTT uses a <code>WEBVTT</code> header and dot milliseconds (<code>00:00:01.000</code>). Preferred for HTML5 <code>&lt;track&gt;</code> elements. This tool exports SRT and TXT; convert SRT→VTT in a subtitle editor if a web player requires VTT.</li>
</ul>
<p>Related guides: <a href="/how-to-convert-mp3-to-text-for-free/">how to convert MP3 to text for free</a> · <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a> · <a href="/how-to-transcribe-a-voice-note-to-text/">how to transcribe a voice note to text</a></p>
<h2>Frequently asked questions</h2>
<dl>
<dt>What is an SRT file?</dt>
<dd>A plain-text subtitle format with numbered cues, time ranges, and caption lines.</dd>
<dt>How are cues built from Whisper?</dt>
<dd>Words are grouped until roughly eight words, five seconds, or 42 characters, using each word’s timestamp.</dd>
<dt>Can I edit timing after export?</dt>
<dd>Yes — use a text editor or dedicated subtitle editor to adjust or split cues.</dd>
<dt>Is my audio uploaded?</dt>
<dd>No — transcription and export run locally in your browser.</dd>
<dt>TXT vs SRT?</dt>
<dd>TXT has no timings; SRT includes sync times for video players and editors.</dd>
<dt>What if timing drifts on long media?</dt>
<dd>The app may retry with a 29-second chunk length; you can still fine-tune the downloaded SRT.</dd>
</dl>
<p><a href="/">← Transcribe and export SRT</a></p>`,
  },
  {
    slug: "how-to-transcribe-a-voice-note-to-text",
    title: "How to Transcribe a Voice Note to Text for Free",
    description:
      "Turn a voice message or phone recording into text in your browser with Whisper: save the audio file, load the model, transcribe, then copy or download TXT.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "How to transcribe a voice note to text",
        description:
          "Turn a voice message or phone recording into text in your browser with Whisper: save the audio file, load the model, transcribe, then copy or download TXT.",
        inLanguage: "en",
        url: "https://free-speech-to-text.web-free.site/how-to-transcribe-a-voice-note-to-text/",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Save the voice note as a file",
            text: "Export or share the voice message from your messaging or recorder app so you have an audio file on your device.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Load the model",
            text: "Open Free Speech to Text and click Load model; the Whisper model is downloaded once and cached.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Pick the language and upload",
            text: "Choose the spoken language, then upload the audio file.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Transcribe and export",
            text: "Click Transcribe, check the text, then use Copy text or Download TXT.",
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I transcribe a WhatsApp or Telegram voice note without uploading it?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Save or share the voice message as an audio file on your device, open Free Speech to Text, and upload it. Whisper runs in your browser; the voice note is not sent to our servers for transcription.",
            },
          },
          {
            "@type": "Question",
            name: "What audio format should my voice note be in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Use any file your browser can decode—common voice-note formats include Opus or OGG, M4A, MP3, and WAV. The app accepts audio and video types via drag and drop or the file picker. If decoding fails, convert the clip to MP3 or WAV and try again.",
            },
          },
          {
            "@type": "Question",
            name: "Does this work for French or Swahili voice messages?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Click the English, French, or Swahili spoken-language buttons before you transcribe so Whisper uses the matching language hint. Pick the language spoken for most of the message for the best results.",
            },
          },
          {
            "@type": "Question",
            name: "Why are names, numbers, or overlapping speakers wrong in the transcript?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Whisper guesses uncommon names, long digit strings, and speech buried under noise or two people talking at once. Record or export the clearest copy you have, choose the correct language, and proofread before you publish or forward the text.",
            },
          },
          {
            "@type": "Question",
            name: "Can I get subtitles from a voice note?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. After transcription, click Download SRT to save a subtitle file built from word-level timestamps. For how cues are grouped and edited, see the SRT export guide on this site.",
            },
          },
          {
            "@type": "Question",
            name: "Is my voice note sent to your servers?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Transcription runs locally in your browser after the Whisper model is downloaded from Hugging Face and cached. We do not operate a transcription API or receive your recordings.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://free-speech-to-text.web-free.site/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "How to transcribe a voice note to text",
            item: "https://free-speech-to-text.web-free.site/how-to-transcribe-a-voice-note-to-text/",
          },
        ],
      },
    ],
    body: `
<h1>How to transcribe a voice note to text</h1>
<p>Voice notes are quick to send but slow to search, quote, or forward as plain text. With <a href="/">Free Speech to Text</a> you can turn a saved voice message or phone memo into a transcript in your browser: Whisper runs on your device, so the recording is not uploaded for transcription. For longer files or live microphone input, see <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a>.</p>
<h2>Saving a voice note as a file</h2>
<p>Most apps keep voice messages inside the chat until you export them. You need a normal audio file on your computer or phone before you upload it to the transcribe page.</p>
<ul>
<li><strong>WhatsApp</strong> — Forward to yourself, use Share or Save to files, or download the attachment from WhatsApp Web or desktop. Clips are often <code>.opus</code> or OGG.</li>
<li><strong>Telegram</strong> — Use save, export, or forward-to-files on mobile, or download the audio from Telegram Desktop.</li>
<li><strong>iPhone Voice Memos</strong> — Share to Files, AirDrop to a Mac, or email the recording (typically M4A).</li>
<li><strong>Android voice recorder</strong> — Share from Recorder or Google Recorder to Drive or Downloads (often M4A, MP3, or WAV).</li>
</ul>
<p>Only transcribe audio you have permission to use, especially messages from other people.</p>
<h2>Common formats and decode errors</h2>
<p>Voice notes often arrive as <strong>Opus in OGG</strong>, <strong>M4A</strong>, <strong>MP3</strong>, or <strong>WAV</strong>. The app accepts <code>audio/*</code> and <code>video/*</code> via drag and drop or the file picker, then decodes audio in the browser like the home-page media player. If decoding fails, convert to MP3 or WAV and upload again. Split very long memos if the tab runs low on memory.</p>
<h2>1. Get the voice note as an audio file</h2>
<ul>
<li><strong>Messaging apps</strong>: most let you share or export a voice message to your phone&#39;s files, or save it from the desktop or web version of the app. Voice messages are often in Opus/OGG or M4A format.</li>
<li><strong>Phone recorder apps</strong>: use the app&#39;s share or export option to save the recording (usually M4A, MP3 or WAV).</li>
<li>Only transcribe recordings you have the right to use, especially messages from other people.</li>
</ul>
<h2>2. Load the model</h2>
<p>Open the <a href="/">home page</a> and click <strong>Load model</strong>. The first load downloads the multilingual Whisper model and caches it in your browser, so it takes longer than later visits. A recent desktop browser is the most reliable; on a phone, close other tabs to free memory.</p>
<h2>3. Choose the spoken language and upload</h2>
<p>Under <strong>Spoken language</strong>, pick <strong>English</strong>, <strong>French</strong>, or <strong>Swahili</strong>. French and Swahili voice notes use the same upload and <strong>Transcribe</strong> flow; choose the language spoken for most of the message. Drag the file onto the media area or use the file picker. <strong>Start microphone</strong> on the home page can capture a replay, but the exported file usually sounds clearer.</p>
<h2>4. Transcribe, check, and export</h2>
<ol>
<li>Click <strong>Transcribe</strong> and keep the tab open until it finishes.</li>
<li>Read the result: names, numbers and words spoken over background noise are the usual mistakes, so correct them before you reuse the text.</li>
<li>Use <strong>Copy text</strong> to paste it into a message or document, or <strong>Download TXT</strong> to keep a file. <strong>Download SRT</strong> gives timed subtitles if you need them.</li>
</ol>
<h2>What to do with the transcript</h2>
<p>After transcription, use <strong>Copy text</strong> for email or chat, <strong>Download TXT</strong> for a file archive, or <strong>Download SRT</strong> for timed subtitles built from word timestamps. If clipboard access is blocked, Copy text falls back to a TXT download. For cue editing and video workflows, read <a href="/how-to-export-speech-to-text-as-srt/">how to export speech to text as SRT</a>. Click a word in the transcript to jump the player to that moment when your clip is loaded.</p>
<h2>Tips for better results</h2>
<ul>
<li>Clear speech close to the microphone transcribes far better than a noisy street recording.</li>
<li>Long recordings take longer; for a very long message, split the audio into shorter parts.</li>
<li>If the language is mixed, choose the language spoken most often.</li>
<li><strong>Background noise</strong> — traffic, cafés, and speakerphone echo confuse Whisper; export the quietest take you have.</li>
<li><strong>Overlapping voices</strong> — two people talking at once often produce missing words; transcribe one speaker when you can.</li>
<li><strong>Names and numbers</strong> — rare names, codes, and long digit strings need a quick proofread before you forward the text.</li>
</ul>
<h2>Privacy</h2>
<p>Your voice note is not sent to Free Speech to Text for processing. Whisper runs in a browser Web Worker; model weights download from Hugging Face once and cache locally. See the <a href="/privacy/">Privacy Policy</a> for how ads on the page are handled.</p>
<h2>Frequently asked questions</h2>
<dl>
<dt>Can I transcribe a WhatsApp or Telegram voice note without uploading it?</dt>
<dd>Yes. Save or share the voice message as an audio file on your device, open Free Speech to Text, and upload it. Whisper runs in your browser; the voice note is not sent to our servers for transcription.</dd>
<dt>What audio format should my voice note be in?</dt>
<dd>Use any file your browser can decode—common voice-note formats include Opus or OGG, M4A, MP3, and WAV. The app accepts audio and video types via drag and drop or the file picker. If decoding fails, convert the clip to MP3 or WAV and try again.</dd>
<dt>Does this work for French or Swahili voice messages?</dt>
<dd>Yes. Click the English, French, or Swahili spoken-language buttons before you transcribe so Whisper uses the matching language hint. Pick the language spoken for most of the message for the best results.</dd>
<dt>Why are names, numbers, or overlapping speakers wrong in the transcript?</dt>
<dd>Whisper guesses uncommon names, long digit strings, and speech buried under noise or two people talking at once. Record or export the clearest copy you have, choose the correct language, and proofread before you publish or forward the text.</dd>
<dt>Can I get subtitles from a voice note?</dt>
<dd>Yes. After transcription, click Download SRT to save a subtitle file built from word-level timestamps. For how cues are grouped and edited, see the SRT export guide on this site.</dd>
<dt>Is my voice note sent to your servers?</dt>
<dd>No. Transcription runs locally in your browser after the Whisper model is downloaded from Hugging Face and cached. We do not operate a transcription API or receive your recordings.</dd>
</dl>
<p>Related guides: <a href="/how-to-convert-mp3-to-text-for-free/">how to convert MP3 to text for free</a> · <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a> · <a href="/how-to-export-speech-to-text-as-srt/">how to export speech to text as SRT</a> · <a href="/">transcribe on the home page</a></p>
<p><a href="/">← Start transcribing</a></p>`,
  },
  {
    slug: "how-to-convert-mp3-to-text-for-free",
    title: "How to Convert MP3 to Text for Free | Free Speech to Text",
    description:
      "Convert MP3, M4A, or WAV to text online for free in your browser with Whisper. Step-by-step upload, language selection, TXT and SRT export, accuracy tips, and privacy.",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "How to convert MP3 to text for free",
        description:
          "Upload an MP3 or other audio file to Free Speech to Text, load the Whisper model, choose the spoken language, transcribe in the browser, then copy or download TXT or SRT.",
        inLanguage: "en",
        url: "https://free-speech-to-text.web-free.site/how-to-convert-mp3-to-text-for-free/",
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Open Free Speech to Text and load the model",
            text: "On the home page, click Load model and wait while the whisper-base_timestamped ONNX weights download once from Hugging Face and cache in your browser.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Choose the spoken language",
            text: "Under Spoken language, select English, French, or Swahili to match the speech in your MP3 or audio file.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Upload your MP3 or audio file",
            text: "Drag and drop the file onto the media area or use the file picker. The page accepts audio and video types your browser can decode, including MP3, M4A, and WAV.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Transcribe and review",
            text: "Click Transcribe and keep the tab open until processing finishes. Read the transcript and click words to jump playback when a preview is loaded.",
          },
          {
            "@type": "HowToStep",
            position: 5,
            name: "Export the text",
            text: "Use Copy text, Download TXT, or Download SRT to save the result. SRT includes timestamps built from word-level cues.",
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I convert MP3 to text online without uploading my file to a server?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. After the Whisper model is cached, your MP3 is decoded and transcribed inside your browser. Free Speech to Text does not run a transcription API that receives your audio files.",
            },
          },
          {
            "@type": "Question",
            name: "Does this work for M4A and WAV files as well as MP3?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In most cases, yes. The upload area accepts any audio or video MIME type your browser can decode via drag and drop or the file picker. If decoding fails, re-encode the clip to MP3 or WAV and try again.",
            },
          },
          {
            "@type": "Question",
            name: "Can I pick a larger Whisper model for better accuracy?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. This site uses a single fixed model, onnx-community whisper-base_timestamped, loaded when you click Load model. You cannot switch to medium or large Whisper variants in the interface.",
            },
          },
          {
            "@type": "Question",
            name: "How long of an MP3 can I transcribe in one go?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "There is no published minute cap in the app, but very long files take more time and memory. On phones or low-RAM tabs, split the recording into shorter segments with an audio editor, transcribe each part, and merge the text afterward.",
            },
          },
          {
            "@type": "Question",
            name: "Can I download the transcript as plain text or subtitles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. After transcription completes, use Download TXT for a plain transcript file, Copy text for the clipboard, or Download SRT for a subtitle file with timings derived from word-level timestamps.",
            },
          },
          {
            "@type": "Question",
            name: "Why is the first MP3 transcription much slower than later ones?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The first visit downloads the Whisper ONNX model from Hugging Face and stores it in your browser cache, which can take several minutes on a slow connection. Return visits reuse the cache and spend most of the wait time on actual inference.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://free-speech-to-text.web-free.site/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "How to convert MP3 to text for free",
            item: "https://free-speech-to-text.web-free.site/how-to-convert-mp3-to-text-for-free/",
          },
        ],
      },
    ],
    body: `
<h1>How to convert MP3 to text for free</h1>
<p>You have a podcast episode, interview, or lecture saved as an MP3 and need searchable text without per-minute API fees. <a href="/">Free Speech to Text</a> lets you <strong>convert MP3 to text free</strong> in the browser: Whisper runs on your device through Transformers.js, so the file is not uploaded for transcription. The same steps work for many M4A or WAV files when your browser can decode them. Below is the exact home-page workflow, accuracy advice, and how to export TXT or SRT.</p>
<h2>MP3 to text online free — without a cloud upload</h2>
<p>Many “mp3 to text online free” services store your file on their servers. Here, you open a page, download the Whisper ONNX model once into browser cache, and <strong>transcribe MP3 to text</strong> in a Web Worker. Network traffic is mostly model weights from Hugging Face—not your recording. You need a modern browser, RAM for long clips, and time on the first model load; you do not get speaker labels, larger Whisper sizes, or a paid API dashboard.</p>
<h2>Supported formats (MP3, M4A, WAV)</h2>
<p>The media area accepts <code>audio/*</code> and <code>video/*</code> via drag and drop or the file picker. Browsers commonly decode <strong>MP3</strong>, <strong>M4A</strong>, <strong>WAV</strong>, OGG, and FLAC. Video uploads use the soundtrack at 16&nbsp;kHz mono for Whisper. If decoding fails, convert to MP3 or WAV and retry.</p>
<h2 id="mp3-steps">Step-by-step: transcribe MP3 to text in the browser</h2>
<ol>
<li><strong>Open the transcribe page.</strong> Use the <a href="/">home page</a> in Chrome, Edge, or Firefox on a computer for the most reliable memory headroom. Phones work for short clips but struggle with hour-long MP3s.</li>
<li><strong>Load the model.</strong> Click <strong>Load model</strong>. The app fetches <code>onnx-community/whisper-base_timestamped</code> from Hugging Face. The on-screen hint shows roughly 77&nbsp;MB on WebAssembly or about 196&nbsp;MB when WebGPU is available—your browser caches the weights afterward. Wait until loading completes and the button changes to <strong>Transcribe</strong> (or prompts you to add audio).</li>
<li><strong>Set the spoken language.</strong> Under <strong>Spoken language</strong>, pick <strong>English</strong>, <strong>French</strong>, or <strong>Swahili</strong>. These buttons set Whisper’s language hint for the next run. The interface does not expose every Whisper language code separately; choose the language spoken for most of the recording. Wrong language settings produce nonsense text even when the audio is clear.</li>
<li><strong>Upload your MP3.</strong> Drag the file onto the dashed media region or click to open the file picker. When decoding works, you will see a player and a “Ready” line with the sample count. You can load the built-in demo clip first if you want to test the pipeline before using your own MP3.</li>
<li><strong>Transcribe.</strong> Click <strong>Transcribe</strong> and leave the tab in the foreground if possible. Progress appears while the Web Worker runs Whisper. Inference time is shown in milliseconds when finished; duration scales with file length and whether WebGPU accelerates the session.</li>
<li><strong>Review and export.</strong> Read the transcript in the results panel. Words are clickable when media is loaded, which helps you spot misheard phrases against playback. Use <strong>Copy text</strong>, <strong>Download TXT</strong>, or <strong>Download SRT</strong>. Plain text is best for notes and articles; SRT is best when you need timed captions. See the <a href="/how-to-export-speech-to-text-as-srt/">SRT export guide</a> for how cues are grouped.</li>
</ol>
<p>Short MP3s such as voicemail or chapter snippets often finish in under a minute once the model is warm. Hour-long podcasts are normal to run, but plan for a longer wait and avoid sleeping the laptop mid-job. If transcription fails silently, confirm the file has audible speech, the language button matches the speaker, and the model reached the ready state before you clicked <strong>Transcribe</strong>.</p>
<p>The same <strong>Transcribe</strong> button handles MP3, WAV, and microphone input. Only the fixed timestamped <code>whisper-base</code> model is available—no medium or large Whisper in the UI. WebGPU is used when the browser supports it; otherwise WebAssembly runs the worker.</p>
<h2>Accuracy tips for MP3 recordings</h2>
<ul>
<li><strong>Background noise</strong> — use the cleanest mix you have; whisper-base does not remove room echo.</li>
<li><strong>Multiple speakers</strong> — there are no speaker labels; overlapping talk may drop words.</li>
<li><strong>Long MP3 files</strong> — split into 15–30&nbsp;minute segments with an audio editor, transcribe each part, and merge text in order.</li>
<li><strong>Music under speech</strong> — loud beds reduce accuracy; lower music before you transcribe important quotes.</li>
<li><strong>Names and numbers</strong> — proofread rare proper nouns and digit strings before publishing.</li>
</ul>
<h2>Privacy</h2>
<p>Your MP3 is processed in the browser tab; we do not operate a transcription API that receives uploads. Model weights load from Hugging Face and cache locally. Ads on the page follow third-party policies (see <a href="/privacy/">Privacy Policy</a>). Clear site data to remove cached model files on shared devices.</p>
<h2>Limits</h2>
<p>There is no fixed minute cap in code, but very long files need memory and time—split audio on phones or tight tabs. Export is TXT, SRT, or clipboard copy only (no built-in VTT). The first visit requires downloading the model; later visits are faster once the cache is warm. For live dictation instead of an existing file, use <strong>Start microphone</strong> on the home page; uploaded MP3s usually sound clearer than a replay through the mic. More capture options are in <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a>.</p>
<p>Related guides: <a href="/how-to-transcribe-audio-to-text-in-the-browser/">how to transcribe audio to text in the browser</a> · <a href="/how-to-export-speech-to-text-as-srt/">how to export speech to text as SRT</a> · <a href="/how-to-transcribe-a-voice-note-to-text/">how to transcribe a voice note to text</a></p>
<h2>Frequently asked questions</h2>
<dl>
<dt>Can I convert MP3 to text online without uploading my file to a server?</dt>
<dd>Yes. After the Whisper model is cached, your MP3 is decoded and transcribed inside your browser. Free Speech to Text does not run a transcription API that receives your audio files.</dd>
<dt>Does this work for M4A and WAV files as well as MP3?</dt>
<dd>In most cases, yes. The upload area accepts any audio or video MIME type your browser can decode. If decoding fails, re-encode the clip to MP3 or WAV and try again.</dd>
<dt>Can I pick a larger Whisper model for better accuracy?</dt>
<dd>No. This site uses a single fixed model, whisper-base_timestamped, when you click Load model. You cannot switch to larger Whisper variants in the interface.</dd>
<dt>How long of an MP3 can I transcribe in one go?</dt>
<dd>There is no published minute cap, but very long files take more time and memory. On low-RAM devices, split the recording into shorter segments and merge the text afterward.</dd>
<dt>Can I download the transcript as plain text or subtitles?</dt>
<dd>Yes. Use Download TXT, Copy text, or Download SRT after transcription completes.</dd>
<dt>Why is the first MP3 transcription much slower than later ones?</dt>
<dd>The first visit downloads the Whisper ONNX model into your browser cache. Later runs reuse the cache and spend most of the time on inference.</dd>
</dl>
<p><a href="/">← Upload an MP3 and transcribe</a></p>`,
  },
];

if (!fs.existsSync(dist)) {
  console.error("dist/ not found — run vite build first");
  process.exit(1);
}

for (const p of pages) {
  const canonical = `${SITE}/${p.slug}/`;
  const dir = path.join(dist, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  const html = pageShell({
    title: p.title,
    description: p.description,
    canonical,
    body: p.body,
    jsonLd: p.jsonLd || [],
  });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

// Enhance root index.html meta if present
const indexPath = path.join(dist, "index.html");
if (fs.existsSync(indexPath)) {
  let html = fs.readFileSync(indexPath, "utf8");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Does my audio leave the device?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Transcription runs entirely in your browser after the model is cached.",
        },
      },
      {
        "@type": "Question",
        name: "Which languages are supported?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Whisper is multilingual; the UI highlights English, French, and Swahili.",
        },
      },
      {
        "@type": "Question",
        name: "Can I export subtitles?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes — download TXT or SRT after transcription.",
        },
      },
    ],
  };
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Free Speech to Text",
    url: SITE,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web browser",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "Free browser-based speech to text with Whisper word timestamps. No uploads.",
  };
  if (!html.includes("FAQPage")) {
    const inject = `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>`;
    html = html.replace("</head>", `${inject}\n</head>`);
    fs.writeFileSync(indexPath, html);
  }
}

console.log(`Generated ${pages.length} static pages in dist/`);