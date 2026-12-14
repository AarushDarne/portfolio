/* -------------------------------------------------------------------
   CONTENT — edit this file to replace the placeholders.

   Everything below is drawn from here when the page loads:
   the recent list, the work page, the write-ups page, the email
   address, the GitHub / LinkedIn links, and every case study and
   write-up detail page.

   Rules:
   - Leave a URL as "" until you have the real one.
   - The caseStudy / url values point at the detail pages that ship
     with the site. Change them only if you rename those files.
   - Add or edit sections to change the text on a detail page.
   - Reload the page after saving.

   The HTML also contains copies of the lists so the site still reads
   without JavaScript. Ignore those copies; this file wins.
   ------------------------------------------------------------------- */

window.SITE = {
  email: "aarushdarne@aol.com",

  socials: {
    github: "https://github.com/AarushDarne",
    linkedin: "https://www.linkedin.com/in/aarushdarne/",
    x: "https://x.com/DarneAarush"
  },

  certifications: [
    {
      name: "CS50's Introduction to Artificial Intelligence with Python",
      issuer: "Harvard University",
      issued: "Aug 2026",
      credentialId: "438fe54e-0d61-42de-a328-98cb3151bbce",
      url: "https://certificates.cs50.io/438fe54e-0d61-42de-a328-98cb3151bbce.pdf?size=letter",
      pinned: true
    },
    {
      name: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      issued: "Jul 2026",
      credentialId: "184b10a7-489a-4aa2-8483-bd2a5b97936a",
      url: "https://www.credly.com/badges/184b10a7-489a-4aa2-8483-bd2a5b97936a/public_url",
      pinned: true
    },
    {
      name: "Oracle Cloud Infrastructure Certified AI Foundations Associate",
      issuer: "Oracle",
      issued: "Jul 2026",
      expires: "Jul 2028",
      credentialId: "e88f0750-5e57-466c-96fc-dc156219a4fc",
      url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=9FD77145A80C92600A758956774C65D28ECBCC1CCC4DEB1BE52F0616678AD4F4",
      pinned: true
    },
    {
      name: "Certified Ethical Hacker (CEH)",
      issuer: "Cisco",
      issued: "Aug 2026",
      credentialId: "726cb229-556f-4bb0-90b3-b92ce4346e85",
      url: "https://www.credly.com/badges/726cb229-556f-4bb0-90b3-b92ce4346e85/public_url"
    },
    {
      name: "Data Science Essentials With Python",
      issuer: "Cisco",
      issued: "Aug 2026",
      credentialId: "74413532-8a6c-48ce-a0dd-40220e4fb464",
      url: "https://www.credly.com/badges/74413532-8a6c-48ce-a0dd-40220e4fb464/public_url"
    },
    {
      name: "Claude Code in Action",
      issuer: "Anthropic",
      issued: "Jul 2026",
      credentialId: "vyz2gajo6yso",
      url: "http://verify.skilljar.com/c/vyz2gajo6yso"
    },
    {
      name: "Introduction to Java",
      issuer: "W3Schools",
      issued: "Mar 2021",
      credentialId: "",
      url: ""
    },
    {
      name: "Introduction to CSS",
      issuer: "W3Schools",
      issued: "Oct 2020",
      credentialId: "",
      url: ""
    },
    {
      name: "Introduction to HTML",
      issuer: "W3Schools",
      issued: "May 2020",
      credentialId: "",
      url: ""
    }
  ],

  recent: [
    {
      kind: "Work",
      title: "VeriFact AI: fact-checking with evidence and transparent reasoning",
      meta: "2026",
      href: "case-verifact.html"
    },
    {
      kind: "Write-up",
      title: "Why I'm building VeriFact AI?",
      meta: "2026",
      href: "write-up-building-verifact.html"
    },
    {
      kind: "Write-up",
      title: "How I got into coding?",
      meta: "2020",
      href: "write-up-how-i-started.html"
    }
  ],

  projects: [
    {
      slug: "verifact-ai",
      name: "VeriFact AI",
      description: "An AI-powered fact-checking platform that verifies claims, URLs, and articles. It retrieves evidence from public sources and returns a verdict with a confidence score, citations, and an explanation.",
      note: "Pre-launch prototype. Live verification is undergoing further testing, benchmarking, and refinement.",
      stack: "Next.js, React, TypeScript, RAG, and Groq",
      year: "2026",
      caseStudy: "case-verifact.html",
      sections: [
        {
          heading: "The problem",
          paragraphs: [
            "Assessing the credibility of online information often means manually searching multiple sources and comparing conflicting claims. It is slow, and it is easy to miss the contradiction that matters."
          ]
        },
        {
          heading: "How it works",
          paragraphs: [
            "VeriFact AI accepts a claim, a URL, or a full article. It retrieves relevant information from public sources, evaluates supporting and contradicting evidence, then presents a structured result.",
            "The workflow uses Retrieval-Augmented Generation (RAG), combining source retrieval with AI-assisted evidence analysis rather than relying on a model answer alone."
          ]
        },
        {
          heading: "What it shows",
          paragraphs: [
            "Each check returns a verdict — Supported, Contradicted, or Inconclusive — along with a confidence score, source citations, a reasoning explanation, and contradiction detection.",
            "The website is a pre-launch preview. Live verification is in development and is being tested and refined before a full launch."
          ]
        }
      ]
    }
  ],

  writeUps: {
    lead: {
      slug: "building-verifact",
      date: "2026",
      readTime: "5 min read",
      title: "Why I'm building VeriFact AI?",
      description: "VeriFact AI started with a simple idea: why should checking whether something is true require so much manual effort?",
      url: "write-up-building-verifact.html",
      sections: [
        {
          heading: "Where it started",
          paragraphs: [
            "VeriFact AI started with a simple idea: why should checking whether something is true require so much manual effort?",
            "I began working on it in February 2026, building everything from the initial interface to the verification system. What started as an idea gradually turned into an AI-powered fact-checking platform that can analyse claims, URLs, and articles."
          ]
        },
        {
          heading: "What it does",
          paragraphs: [
            "The project uses Retrieval-Augmented Generation (RAG) to retrieve information from public sources and analyse supporting and contradicting evidence.",
            "The goal is not just to give someone a True or False answer, but to show them why, where the information came from, and how confident the system is."
          ]
        },
        {
          heading: "The slow parts",
          paragraphs: [
            "Building it hasn't exactly been straightforward. My old, slow laptop made development considerably more time-consuming. The interface took around four months, followed by approximately six months of work on live verification.",
            "There's still benchmarking, testing, and polishing left before launch."
          ]
        },
        {
          heading: "The point",
          paragraphs: [
            "Don't just tell people what's true. Show them the evidence so they can understand it themselves."
          ]
        }
      ]
    },
    more: [
      {
        slug: "how-i-started",
        date: "2020",
        datetime: "2020-01",
        readTime: "4 min read",
        title: "How I got into coding?",
        description: "I started breaking things around 2020, learned to fix them, and somehow never stopped.",
        url: "write-up-how-i-started.html",
        sections: [
          {
            heading: "Before the AI tools",
            paragraphs: [
              "I started experimenting with software development around January 2020, before COVID. Back then, everything was hands-on. I'd write code, break things, debug them, and spend hours figuring out why something wasn't working.",
              "Most of my learning came from experimenting and trying things myself."
            ]
          },
          {
            heading: "Then ChatGPT showed up",
            paragraphs: [
              "When ChatGPT arrived in 2022, it changed how I approached development. I remember spending almost a month trying to fix a particular bug, only to get it resolved with AI assistance in about an hour.",
              "Since then, I've learned to combine my own understanding with AI tools rather than relying entirely on either."
            ]
          },
          {
            heading: "Back to the keyboard",
            paragraphs: [
              "In 2025, I started getting back into writing more code myself as the projects I wanted to build became more complex.",
              "I'm still learning, experimenting, and building things simply because I enjoy figuring out how they work."
            ]
          }
        ]
      }
    ]
  }
};
