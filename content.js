/* -------------------------------------------------------------------
   CONTENT — edit this file to replace the placeholders.

   Everything below is drawn from here when the page loads:
   the recent list, the work page, the write-ups page, the email
   address and the GitHub / LinkedIn links.

   Rules:
   - Leave a URL as "" until you have the real one.
   - Keep the internal links (work.html, write-ups.html) as they are.
   - Reload the page after saving.

   The HTML also contains a copy of this content so the site still
   reads without JavaScript. Ignore that copy; this file wins.
   ------------------------------------------------------------------- */

window.SITE = {
  email: "hello@aarush.dev",

  socials: {
    github: "",
    linkedin: ""
  },

  recent: [
    {
      kind: "Write up",
      title: "The migration that took three weekends",
      meta: "Nov 2026",
      href: "write-ups.html"
    },
    {
      kind: "Write up",
      title: "A spreadsheet beat my first build for a year",
      meta: "Aug 2026",
      href: "write-ups.html"
    },
    {
      kind: "Work",
      title: "Plot, booking and rosters for three climbing gyms",
      meta: "2025",
      href: "work.html"
    }
  ],

  projects: [
    {
      name: "VeriFact AI",
      description: "AI-powered fact-checking for claims, URLs, articles and screenshots. Built a RAG-based verification platform that analyses information, cross-checks trusted sources and explains what's true, false or uncertain.",
      note: "Make verifying information easier than believing it blindly.",
      stack: "TypeScript, Next.js, Tailwind CSS, Groq API,",
      year: "2026",
    },
    
    
  ],

  writeUps: {
    lead: {
      date: "Nov 2026",
      readTime: "8 min read",
      title: "The migration that took three weekends",
      description: "The plan was right. The execution still cost a month of Saturdays, and two of them were my own fault. A Postgres migration that should have been a one-way door, and the three things I would do in a different order next time.",
      url: ""
    },
    more: [
      {
        date: "Aug 2026",
        datetime: "2026-08",
        readTime: "6 min read",
        title: "A spreadsheet beat my first build for a year",
        description: "What the gym kept doing that my app made hard, and what I copied back from the spreadsheet.",
        url: ""
      },
      {
        date: "Apr 2026",
        datetime: "2026-04",
        readTime: "5 min read",
        title: "Three colors is a design system",
        description: "Small teams need rules they can remember, not a token file with two hundred entries.",
        url: ""
      },
      {
        date: "Jan 2026",
        datetime: "2026-01",
        readTime: "7 min read",
        title: "Partial writes on a warehouse floor",
        description: "Why Waybill queues every scan, and what it took to make sync behave for one courier.",
        url: ""
      }
    ]
  }
};
