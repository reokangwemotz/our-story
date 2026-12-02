"use client";

import { useMemo, useState } from "react";

const memories = [
  {
    "id": 1,
    "category": "The beginning",
    "title": "The call that made us official",
    "src": "/memories/01-the-call-that-made-us-official.webp",
    "caption": "The call that made us official. A little piece of our story, kept right here."
  },
  {
    "id": 2,
    "category": "Our first date",
    "title": "Asking you ot be my girlfriend officially",
    "src": "/memories/02-asking-you-ot-be-my-girlfriend-officially.webp",
    "caption": "Asking you ot be my girlfriend officially. A little piece of our story, kept right here."
  },
  {
    "id": 3,
    "category": "Our first date",
    "title": "First picture together",
    "src": "/memories/03-first-picture-together.webp",
    "caption": "First picture together. A little piece of our story, kept right here."
  },
  {
    "id": 4,
    "category": "Our first date",
    "title": "First selfie together",
    "src": "/memories/04-first-selfie-together.webp",
    "caption": "First selfie together. A little piece of our story, kept right here."
  },
  {
    "id": 5,
    "category": "Our first date",
    "title": "The first picture I got of you",
    "src": "/memories/05-the-first-picture-i-got-of-you.webp",
    "caption": "The first picture I got of you. A little piece of our story, kept right here."
  },
  {
    "id": 6,
    "category": "Our first date",
    "title": "The setting",
    "src": "/memories/06-the-setting.webp",
    "caption": "The setting. A little piece of our story, kept right here."
  },
  {
    "id": 7,
    "category": "Our first date",
    "title": "Watching you get tipsy",
    "src": "/memories/07-watching-you-get-tipsy.webp",
    "caption": "Watching you get tipsy. A little piece of our story, kept right here."
  },
  {
    "id": 8,
    "category": "Adventures",
    "title": "Arcade date",
    "src": "/memories/08-arcade-date.webp",
    "caption": "Arcade date. A little piece of our story, kept right here."
  },
  {
    "id": 9,
    "category": "Adventures",
    "title": "Attended a wedding together",
    "src": "/memories/09-attended-a-wedding-together.webp",
    "caption": "Attended a wedding together. A little piece of our story, kept right here."
  },
  {
    "id": 10,
    "category": "Adventures",
    "title": "Beach date",
    "src": "/memories/10-beach-date.webp",
    "caption": "Beach date. A little piece of our story, kept right here."
  },
  {
    "id": 11,
    "category": "Adventures",
    "title": "beach selfie",
    "src": "/memories/11-beach-selfie.webp",
    "caption": "Beach selfie. A little piece of our story, kept right here."
  },
  {
    "id": 12,
    "category": "Adventures",
    "title": "Boat cruise with table Mountain",
    "src": "/memories/12-boat-cruise-with-table-mountain.webp",
    "caption": "Boat cruise with table Mountain. A little piece of our story, kept right here."
  },
  {
    "id": 13,
    "category": "Adventures",
    "title": "Boat cruise",
    "src": "/memories/13-boat-cruise.webp",
    "caption": "Boat cruise. A little piece of our story, kept right here."
  },
  {
    "id": 14,
    "category": "Adventures",
    "title": "Drinks at Rooftop Avenue",
    "src": "/memories/14-drinks-at-rooftop-avenue.webp",
    "caption": "Drinks at Rooftop Avenue. A little piece of our story, kept right here."
  },
  {
    "id": 15,
    "category": "Adventures",
    "title": "Grocery run",
    "src": "/memories/15-grocery-run.webp",
    "caption": "Grocery run. A little piece of our story, kept right here."
  },
  {
    "id": 16,
    "category": "Adventures",
    "title": "Picture together after signing in",
    "src": "/memories/16-picture-together-after-signing-in.webp",
    "caption": "Picture together after signing in. A little piece of our story, kept right here."
  },
  {
    "id": 17,
    "category": "Adventures",
    "title": "Posing in the famous frame in CPT",
    "src": "/memories/17-posing-in-the-famous-frame-in-cpt.webp",
    "caption": "Posing in the famous frame in CPT. A little piece of our story, kept right here."
  },
  {
    "id": 18,
    "category": "Adventures",
    "title": "trying out new food",
    "src": "/memories/18-trying-out-new-food.webp",
    "caption": "Trying out new food. A little piece of our story, kept right here."
  },
  {
    "id": 19,
    "category": "Adventures",
    "title": "Wine tasting",
    "src": "/memories/19-wine-tasting.webp",
    "caption": "Wine tasting. A little piece of our story, kept right here."
  },
  {
    "id": 20,
    "category": "Our special memories",
    "title": "Going for the boat cruise",
    "src": "/memories/20-going-for-the-boat-cruise.webp",
    "caption": "Going for the boat cruise. A little piece of our story, kept right here."
  },
  {
    "id": 21,
    "category": "Our special memories",
    "title": "Last selfie together in CPT",
    "src": "/memories/21-last-selfie-together-in-cpt.webp",
    "caption": "Last selfie together in CPT. A little piece of our story, kept right here."
  },
  {
    "id": 22,
    "category": "Our special memories",
    "title": "Painting our canvases",
    "src": "/memories/22-painting-our-canvases.webp",
    "caption": "Painting our canvases. A little piece of our story, kept right here."
  },
  {
    "id": 23,
    "category": "Our special memories",
    "title": "Shoe cam",
    "src": "/memories/23-shoe-cam.webp",
    "caption": "Shoe cam. A little piece of our story, kept right here."
  },
  {
    "id": 24,
    "category": "Our special memories",
    "title": "Spotted a seagull",
    "src": "/memories/24-spotted-a-seagull.webp",
    "caption": "Spotted a seagull. A little piece of our story, kept right here."
  },
  {
    "id": 25,
    "category": "Our special memories",
    "title": "Swimming together",
    "src": "/memories/25-swimming-together.webp",
    "caption": "Swimming together. A little piece of our story, kept right here."
  },
  {
    "id": 26,
    "category": "Our special memories",
    "title": "Taking pictures together on our first date",
    "src": "/memories/26-taking-pictures-together-on-our-first-date.webp",
    "caption": "Taking pictures together on our first date. A little piece of our story, kept right here."
  },
  {
    "id": 27,
    "category": "Our special memories",
    "title": "Toasting on a boat cruise",
    "src": "/memories/27-toasting-on-a-boat-cruise.webp",
    "caption": "Toasting on a boat cruise. A little piece of our story, kept right here."
  },
  {
    "id": 28,
    "category": "Our special memories",
    "title": "Travelling to the wine farm",
    "src": "/memories/28-travelling-to-the-wine-farm.webp",
    "caption": "Travelling to the wine farm. A little piece of our story, kept right here."
  },
  {
    "id": 29,
    "category": "Our special memories",
    "title": "Walking down to the beach",
    "src": "/memories/29-walking-down-to-the-beach.webp",
    "caption": "Walking down to the beach. A little piece of our story, kept right here."
  },
  {
    "id": 30,
    "category": "Our everyday moments",
    "title": "Accompanying you home",
    "src": "/memories/30-accompanying-you-home.webp",
    "caption": "Accompanying you home. A little piece of our story, kept right here."
  },
  {
    "id": 31,
    "category": "Our everyday moments",
    "title": "Call gossipping",
    "src": "/memories/31-call-gossipping.webp",
    "caption": "Call gossipping. A little piece of our story, kept right here."
  },
  {
    "id": 32,
    "category": "Our everyday moments",
    "title": "Check in call after a long day",
    "src": "/memories/32-check-in-call-after-a-long-day.webp",
    "caption": "Check in call after a long day. A little piece of our story, kept right here."
  },
  {
    "id": 33,
    "category": "Our everyday moments",
    "title": "Napping",
    "src": "/memories/33-napping.webp",
    "caption": "Napping. A little piece of our story, kept right here."
  },
  {
    "id": 34,
    "category": "Our everyday moments",
    "title": "Playing with your nose",
    "src": "/memories/34-playing-with-your-nose.webp",
    "caption": "Playing with your nose. A little piece of our story, kept right here."
  },
  {
    "id": 35,
    "category": "Our everyday moments",
    "title": "Showing me your outfit again",
    "src": "/memories/35-showing-me-your-outfit-again.webp",
    "caption": "Showing me your outfit again. A little piece of our story, kept right here."
  },
  {
    "id": 36,
    "category": "Our everyday moments",
    "title": "Showing me your outfit",
    "src": "/memories/36-showing-me-your-outfit.webp",
    "caption": "Showing me your outfit. A little piece of our story, kept right here."
  },
  {
    "id": 37,
    "category": "Our everyday moments",
    "title": "You yawning because you are always sleepy",
    "src": "/memories/37-you-yawning-because-you-are-always-sleepy.webp",
    "caption": "You yawning because you are always sleepy. A little piece of our story, kept right here."
  }
];

const chapters = [
  { name: "All memories", short: "Everything", intro: "Every little piece of us, together in one place." },
  { name: "The beginning", short: "The beginning", intro: "Every great story has a moment when it quietly becomes ours." },
  { name: "Our first date", short: "First date", intro: "The firsts: the pictures, the little details, and the moment we stepped into this together." },
  { name: "Adventures", short: "Adventures", intro: "New places, new experiences, and the fun of having you beside me." },
  { name: "Our special memories", short: "Special memories", intro: "The moments that deserve their own little page in our story." },
  { name: "Our everyday moments", short: "Everyday moments", intro: "Because love is also in the calls, the laughs, the sleepy moments, and simply showing up." },
];

const reasons = [
  "I love the way ordinary moments become special when you're part of them.",
  "I love our conversations, the gossip, and the little check-ins.",
  "I love discovering new places and experiences with you.",
  "I love the laughter we find in the smallest things.",
  "I love that this story is made of big adventures and quiet, everyday moments.",
  "I love having someone whose memories I want to keep turning into pages."
];

export default function Home() {
  const [activeChapter, setActiveChapter] = useState("All memories");
  const [selected, setSelected] = useState(null);
  const [opened, setOpened] = useState(false);
  const [reasonIndex, setReasonIndex] = useState(-1);
  const [letterOpen, setLetterOpen] = useState(false);

  const filtered = useMemo(
    () => activeChapter === "All memories" ? memories : memories.filter(m => m.category === activeChapter),
    [activeChapter]
  );
  const currentIntro = chapters.find(c => c.name === activeChapter)?.intro || chapters[0].intro;

  return (
    <main>
      <div className="paper-grain" />
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">✳</span> our little archive</a>
        <nav>
          <a href="#chapters">The memories</a>
          <a href="#love-note">A little note</a>
        </nav>
        <span className="anniversary-tag">VOL. 01 · 2025—2026</span>
      </header>

      <section className="hero" id="home">
        <div className="hero-stamp">A KEEPSAKE OF US<br/><b>NO. 001</b></div>
        <div className="hero-copy">
          <p className="eyebrow">A collection of moments, big and small</p>
          <h1>Our story,<br/><em>one page at a time.</em></h1>
          <p className="hero-sub">For Ann, with love. A little place to revisit the moments that made this first year ours.</p>
          <button className="primary-button" onClick={() => { setOpened(true); document.getElementById("chapters")?.scrollIntoView({behavior:"smooth"}); }}>
            {opened ? "Keep wandering" : "Open our memory book"} <span>↗</span>
          </button>
          <div className="hero-date"><span>25 NOVEMBER 2025</span><i>✦</i><span>25 NOVEMBER 2026</span></div>
        </div>
        <div className="hero-collage">
          <div className="tape tape-one" />
          <figure className="polaroid polaroid-main">
            <img src={memories.find(m => m.category === "Our first date")?.src || memories[0]?.src} alt="A memory from our first date" />
            <figcaption>the start of something lovely</figcaption>
          </figure>
          <figure className="polaroid polaroid-small">
            <img src={memories.find(m => m.category === "The beginning")?.src || memories[1]?.src} alt="A memory from the beginning" />
            <figcaption>and then, there was us</figcaption>
          </figure>
          <span className="scribble">♡</span>
          <span className="collage-note">kept close<br/>to the heart</span>
        </div>
        <div className="hero-bottom"><span>SCROLL TO TURN THE PAGE</span><span>↓</span><span>MADE WITH LOVE, ALWAYS</span></div>
      </section>

      <section className="intro-strip">
        <span className="section-kicker">A NOTE FROM THE ARCHIVIST</span>
        <p>Some memories are photographs. Some are feelings. The best ones are both.</p>
        <span className="tiny-flower">✿</span>
      </section>

      <section className="memories-section" id="chapters">
        <div className="section-heading">
          <div><p className="eyebrow">THE PHOTO ALBUM</p><h2>Little moments,<br/><em>lasting forever.</em></h2></div>
          <p className="section-side">Five chapters. Countless little details.<br/>One story we're lucky to call ours.</p>
        </div>
        <div className="chapter-tabs" role="tablist" aria-label="Memory chapters">
          {chapters.map(c => <button key={c.name} className={activeChapter === c.name ? "chapter-tab active" : "chapter-tab"} onClick={() => setActiveChapter(c.name)}>{c.short}</button>)}
        </div>
        <div className="chapter-intro"><span>✳</span><p>{currentIntro}</p><small>{filtered.length} {filtered.length === 1 ? "memory" : "memories"}</small></div>
        <div className="memory-grid">
          {filtered.map((m, i) => (
            <button className={`memory-card card-${(i % 4) + 1}`} key={m.id} onClick={() => setSelected(m)}>
              <span className="photo-wrap"><img src={m.src} alt={m.title} loading="lazy"/><span className="view-mark">↗</span></span>
              <span className="memory-caption"><small>{m.category.toUpperCase()}</small><b>{m.title}</b></span>
            </button>
          ))}
        </div>
      </section>

      <section className="reasons-section">
        <div className="reason-ornament">✳</div>
        <p className="eyebrow">A LITTLE GAME FOR YOU</p>
        <h2>One thing I love<br/><em>about you...</em></h2>
        <p className="reason-hint">Tap the button. There are a few things worth saying.</p>
        <div className="reason-paper">
          <span className="paper-heart">♡</span>
          <p>{reasonIndex < 0 ? "A little note is waiting for you..." : reasons[reasonIndex]}</p>
          <small>{reasonIndex < 0 ? "SEALED WITH LOVE" : `A REASON TO SMILE · ${reasonIndex + 1} / ${reasons.length}`}</small>
        </div>
        <button className="outline-button" onClick={() => setReasonIndex((reasonIndex + 1) % reasons.length)}>{reasonIndex < 0 ? "Reveal a reason" : "Another little reason"} <span>♡</span></button>
      </section>

      <section className="letter-section" id="love-note">
        <div className="letter-side">
          <p className="eyebrow">P.S. THIS PART IS FOR YOU</p>
          <h2>A letter,<br/><em>just for Ann.</em></h2>
          <p>Not everything fits inside a photograph. Some things are better said in a letter.</p>
        </div>
        <div className="envelope-area">
          <button className={`envelope ${letterOpen ? "is-open" : ""}`} onClick={() => setLetterOpen(!letterOpen)} aria-label={letterOpen ? "Close letter" : "Open letter"}>
            <span className="envelope-letter"><b>My Ann,</b><br/><br/>One year of us. A year of memories, adventures, ordinary days and moments I never want to forget.<br/><br/>Thank you for being part of this chapter. Here's to all the pages still waiting to be written.<br/><br/><i>With love, always ♡</i></span>
            <span className="envelope-flap" />
            <span className="envelope-front">FOR ANN <b>♡</b></span>
            <span className="wax-seal">♡</span>
          </button>
          <p className="envelope-hint">{letterOpen ? "Tap the envelope to fold the letter away" : "Tap the envelope to open your letter"}</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-flower">✿</div>
        <p className="eyebrow">THE FIRST VOLUME</p>
        <h2>One year down.<br/><em>So many pages to go.</em></h2>
        <p className="footer-line">25.11.2025 — 25.11.2026</p>
        <span className="footer-signoff">made with love, for Ann ♡</span>
      </footer>

      {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={() => setSelected(null)}>
        <button className="lightbox-close" onClick={() => setSelected(null)} aria-label="Close">×</button>
        <div className="lightbox-content" onClick={e => e.stopPropagation()}>
          <img src={selected.src} alt={selected.title}/>
          <div className="lightbox-caption"><small>{selected.category.toUpperCase()}</small><h3>{selected.title}</h3><p>{selected.caption}</p></div>
        </div>
      </div>}
    </main>
  );
}
