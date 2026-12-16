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
        readTime: "6 min read",
        title: "How I got into coding?",
        description: "I started breaking things around 2020, learned to fix them, and somehow never stopped.",
        url: "write-up-how-i-started.html",
        sections: [
          {
            heading: "Where it started",
            paragraphs: [
              "I didn't start coding because I wanted to become a software engineer. I started because I wanted to understand how things worked.",
              "My journey with software development started around January 2020, before COVID changed almost everything.",
              "Back then, I didn't have a roadmap, a mentor, or a clear idea of what I was doing. I was just curious. I wanted to build things, understand how software worked, and figure out how a few lines of code could turn into something people could actually use.",
              "Most of my learning happened through experimentation. I'd write code, break things, search for solutions, try again, and sometimes spend hours debugging something that turned out to be a tiny mistake. There wasn't always someone to ask for help. Quite often, the only way forward was to figure it out myself.",
              "And honestly, I enjoyed that process."
            ]
          },
          {
            heading: "When everything changed",
            paragraphs: [
              "For a long time, development meant writing almost everything manually. If something broke, I'd sit there trying to understand why. Sometimes a problem that should have taken minutes would consume days.",
              "Then, in 2022, I started experimenting with ChatGPT.",
              "I remember being stuck on a major bug for almost a month. I had tried different approaches, gone through the code repeatedly, and still couldn't figure it out. ChatGPT helped me solve it in roughly an hour.",
              "That was a turning point.",
              "It wasn't just about fixing a bug. It made me reconsider how software could be built.",
              "I started spending more time understanding code, exploring architectures, experimenting with AI tools, and figuring out how to use them to move faster. My approach to development changed quite a bit.",
              "But I also learned something important: generating code is one thing; understanding what you're building is another."
            ]
          },
          {
            heading: "Learning by building",
            paragraphs: [
              "I never really followed a conventional learning path.",
              "Over the years, I explored different programming languages, frameworks, technologies, and approaches. Some experiments went nowhere. Some projects taught me more than any tutorial could.",
              "I also spent time working on projects for others, learning how to approach real requirements rather than just building things because they looked interesting.",
              "Not everything worked out. Some ideas stayed unfinished, some implementations didn't scale, and some decisions had to be reconsidered.",
              "But every project left me with something new to learn."
            ]
          },
          {
            heading: "Coming back to the fundamentals",
            paragraphs: [
              "By 2025, I found myself returning to something I had gradually moved away from: writing code more hands-on.",
              "AI tools had become incredibly useful, but I was also beginning to notice their limitations, especially when projects became larger and more complex.",
              "I wanted to understand more of what was happening underneath the abstractions. I wanted to be able to build, debug, and make architectural decisions without depending entirely on generated solutions.",
              "So I started getting closer to the code again.",
              "I don't think AI and traditional development have to compete with each other. I see them as different parts of the same process. AI can accelerate development, but engineering still requires understanding, judgment, and responsibility.",
              "That balance is something I'm still figuring out."
            ]
          },
          {
            heading: "What I have learned along the way",
            paragraphs: [
              "Looking back, I don't think the most important thing I've learned is a programming language, framework, or particular technology.",
              "It's how to approach problems.",
              "I've learned that:",
              "- You don't need to understand everything before you start building.",
              "- Tutorials can teach you syntax, but projects teach you engineering.",
              "- Debugging is not wasted time; it's part of understanding a system.",
              "- AI can make you faster, but it cannot replace your responsibility to understand what you build.",
              "- Not every project needs to become a startup, and not every experiment needs to succeed.",
              "- Sometimes the most valuable thing you gain from a project is knowing what not to do next time.",
              "I've also learned to be comfortable with not knowing something. Technology changes constantly, and pretending to know everything is probably one of the worst approaches a developer can take."
            ]
          },
          {
            heading: "What's next?",
            paragraphs: [
              "I'm still learning, still experimenting, and still building.",
              "I have interests beyond conventional web development, particularly artificial intelligence, foundation models, agentic systems, and Apple's software ecosystem. I want to explore how much further software engineering can go and what becomes possible when we combine strong engineering fundamentals with newer technologies.",
              "There are ideas I haven't talked much about yet, and projects that are still in their early stages.",
              "I don't know exactly where this journey will take me. I do know that I want to keep building things that are useful, understand the technology behind them, and challenge myself with problems that don't have obvious solutions.",
              "If there's one thing that has stayed consistent since January 2020, it's curiosity.",
              "I started by trying to understand how a few lines of code worked.",
              "I'm still trying to understand how things work. Just at a much bigger scale now.",
              "And I think that's the best part of this journey: I'm nowhere near finished."
            ]
          }
        ]
      }
    ]
  }
};
