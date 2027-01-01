/* -------------------------------------------------------------------
   CONTENT — edit this file to replace the placeholders.

   Everything below is drawn from here when the page loads:
   the recent list, the work page, the write-ups page, the papers
   page, the email address, the GitHub / LinkedIn links, and every
   case study and write-up detail page.

   Rules:
   - Leave a URL as "" until you have the real one.
   - The caseStudy / url values point at the detail pages that ship
     with the site. Change them only if you rename those files.
   - Add or edit sections to change the text on a detail page.
   - Start a line with "- " for a bullet or "1. " for a numbered item.
   - Reload the page after saving.

   The HTML also contains copies of the lists and the article text, so
   search engines and visitors without JavaScript can read them. With
   JavaScript on, this file wins. After editing here, update the copy in
   the matching HTML page too.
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
      name: "Ethical Hacker",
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
      stack: "Next.js, React, TypeScript, RAG, Groq, and MCP",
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
          heading: "Use it from an AI assistant",
          paragraphs: [
            "VeriFact AI also has a Model Context Protocol (MCP) server. MCP is an open standard that lets AI assistants use outside tools, so an assistant such as Claude can run a fact-check from inside a conversation.",
            "The server provides one tool, check_claim. It accepts three kinds of input:",
            "- Claim: A full sentence to verify.",
            "- URL: The address of a web page to check.",
            "- Article: Pasted article text, up to 5,000 characters.",
            "For each check, the tool searches the web, reads up to five pages, and returns a verdict with a confidence score, quotes from those pages, and links to the sources."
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

  papers: [
    {
      title: "Checking Online Claims with Language Models",
      authors: "Aarush Darne",
      type: "Working paper",
      date: "1 Jan 2027",
      datetime: "2027-01-01",
      summary: "This working paper looks at how a claim-checking system can use a language model without trusting it completely. It describes a prototype in which the model proposes a verdict from web evidence, and fixed rules in code confirm quotes, limit confidence and return Inconclusive when no quote backs the verdict. In a first test on 20 mostly well-known claims, the prototype gave the expected verdict on 17. This sample is too small to give a reliable accuracy figure.",
      doi: "10.5281/zenodo.25837244"
    }
  ],

  writeUps: {
    lead: {
      slug: "building-verifact",
      date: "2026",
      readTime: "8 min read",
      title: "Why I'm building VeriFact AI?",
      description: "The internet has made information easier to access than ever. But figuring out whether that information is actually true is becoming increasingly difficult.",
      url: "write-up-building-verifact.html",
      sections: [
        {
          heading: "Where it started",
          paragraphs: [
            "The internet has made information easier to access than ever. But figuring out whether that information is actually true is becoming increasingly difficult.",
            "I started working on VeriFact AI in February 2026 with a question in mind:",
            "What if verifying something you see online was as simple as submitting it to a platform and getting an evidence-backed explanation?",
            "It sounds straightforward. Submit a claim, let AI analyse it, and receive an answer.",
            "But building something like this properly requires much more than connecting an AI model to a search engine."
          ]
        },
        {
          heading: "The problem I wanted to solve",
          paragraphs: [
            "Every day, we come across hundreds of claims online. They appear in social media posts, news articles, screenshots, videos, websites, and everyday conversations.",
            "Some are accurate. Some are misleading. Others are completely fabricated.",
            "The problem isn't necessarily that information is unavailable. There are plenty of search engines, news websites, and fact-checking organisations. The problem is that finding reliable evidence, comparing different sources, and understanding why something is true or false takes time.",
            "I wanted to make that process easier.",
            "Not by creating another chatbot that confidently answers questions, but by building a system that retrieves information, examines evidence, and explains its conclusions.",
            "That became the idea behind VeriFact AI."
          ]
        },
        {
          heading: "What is VeriFact AI?",
          paragraphs: [
            "VeriFact AI is an AI-powered fact-checking platform built around Retrieval-Augmented Generation (RAG), trusted public sources, and transparent AI reasoning.",
            "Rather than limiting verification to plain text, the platform supports different types of input.",
            "Users can submit:",
            "- Claims: A statement they want to verify.",
            "- URLs: Links to webpages containing information they want checked.",
            "- Articles: Longer pieces of written content.",
            "- Screenshots: Images containing claims or potentially misleading information.",
            "VeriFact AI processes the submitted information and produces a structured verification result containing a verdict, confidence score, supporting citations, reasoning, and potential contradictions.",
            "The objective isn't simply to tell someone whether something is true or false. It's to show them what evidence supports that conclusion and where uncertainty remains."
          ]
        },
        {
          heading: "The engineering behind it",
          paragraphs: [
            "One of the first things I discovered was that a fact-checking system needs much more than a language model.",
            "A model can generate a convincing explanation even when it doesn't have sufficient evidence. That's precisely the kind of behaviour I wanted to avoid.",
            "I started exploring how Retrieval-Augmented Generation could help.",
            "Instead of relying entirely on what a model already knows, RAG allows the system to retrieve relevant information from external sources and use that evidence as context when generating its response.",
            "This became an important part of VeriFact AI's architecture.",
            "The verification pipeline brings together several components:",
            "1. Input processing: Accepting and validating the information submitted by the user.",
            "2. Query generation: Understanding the claim and generating relevant search queries.",
            "3. Information retrieval: Finding potentially useful information from external sources.",
            "4. Content extraction: Retrieving readable content from webpages.",
            "5. Evidence selection: Identifying relevant information and preparing it for analysis.",
            "6. AI reasoning: Evaluating the collected evidence and generating a structured assessment.",
            "7. Validation: Checking the generated response against the expected structure and available evidence.",
            "8. Result generation: Returning the verdict, confidence, citations, and explanation.",
            "Keeping these components separate makes the system easier to reason about, maintain, and improve."
          ]
        },
        {
          heading: "Designing for evidence, not just answers",
          paragraphs: [
            "A major design principle behind VeriFact AI is that an AI-generated answer shouldn't automatically be treated as a verified answer.",
            "The system needs to consider the quality and relevance of the retrieved information.",
            "For example, finding several webpages that repeat the same statement doesn't necessarily mean the statement is true. Similarly, two sources may present conflicting information, or the available evidence may not be sufficient to reach a conclusion.",
            "These situations require more careful reasoning.",
            "That's why VeriFact AI uses structured verdicts:",
            "- Supported: The available evidence supports the claim.",
            "- Contradicted: The available evidence conflicts with the claim.",
            "- Inconclusive: There isn't sufficient reliable evidence to reach a confident conclusion.",
            "The confidence score provides additional context, while citations allow users to examine the underlying sources themselves.",
            "I consider uncertainty an important part of the system. A reliable fact-checking platform shouldn't manufacture certainty simply because a user expects a definitive answer."
          ]
        },
        {
          heading: "Security and reliability",
          paragraphs: [
            "Another important part of building VeriFact AI was considering what happens beyond the ideal use case.",
            "Users can submit external URLs, which means the system must treat those inputs carefully.",
            "The backend incorporates safeguards around external requests, including protections against unsafe network destinations, response-size limits, content-type validation, and input restrictions.",
            "Caching also plays an important role in reducing unnecessary requests and improving efficiency.",
            "These engineering decisions might not be visible in the interface, but they contribute to making the overall platform more dependable."
          ]
        },
        {
          heading: "Building within constraints",
          paragraphs: [
            "I wanted to keep development as close to zero-cost as possible.",
            "That meant being selective about external services, API usage, infrastructure, and model selection.",
            "Instead of depending on expensive services for every component, I explored alternatives that could fit within the project's constraints.",
            "I also made a conscious decision not to introduce technologies simply because they were popular.",
            "For example, I didn't want to add a vector database or embeddings without a clear architectural reason. Every additional component introduces complexity, maintenance requirements, and potential failure points.",
            "My preference was to understand the system's actual requirements first and then choose the technology.",
            "Working with an older, relatively slow laptop also made development more challenging. Tasks that might otherwise be straightforward sometimes required considerably more patience.",
            "But these limitations influenced how I approached the architecture and resource usage."
          ]
        },
        {
          heading: "The interface and user experience",
          paragraphs: [
            "I wanted VeriFact AI to feel like a proper product rather than a technical demonstration.",
            "Fact-checking can involve complicated processes, but users shouldn't have to understand the underlying architecture to use the platform.",
            "The interface is designed around a simple interaction: provide information and receive an understandable verification result.",
            "The experience brings together the different input modes, verification progress, verdict presentation, confidence information, citations, and reasoning.",
            "The goal is to make the result understandable without hiding the complexity or evidence behind it."
          ]
        },
        {
          heading: "What building VeriFact AI taught me",
          paragraphs: [
            "This project changed how I think about AI engineering.",
            "It's easy to focus on the model being used when building an AI application. But the model is only one component of a much larger system.",
            "How does it receive information? Where does that information come from? How is it processed? Can the result be verified? What happens when sources disagree? What happens when the model gets something wrong?",
            "These questions matter just as much as model selection.",
            "I've learned that building an AI-powered product isn't simply about making a model do something impressive.",
            "It's about designing an entire system around it.",
            "Sometimes the most important engineering decision isn't which model to use. It's deciding what the model should not be allowed to do."
          ]
        },
        {
          heading: "The idea behind VeriFact AI",
          paragraphs: [
            "VeriFact AI started with a simple observation: information is everywhere, but understanding its credibility isn't always easy.",
            "I wanted to build something that could help people move beyond simply receiving AI-generated answers and start examining the evidence behind them.",
            "That meant thinking about retrieval, reasoning, source quality, uncertainty, security, and the overall user experience as parts of one system.",
            "The most important principle behind the project is that an answer should be more than convincing. It should be explainable, traceable, and grounded in evidence.",
            "Because information shouldn't just be easy to find. It should be easier to verify."
          ]
        }
      ]
    },
    more: [
      {
        slug: "school-library",
        date: "2025",
        datetime: "2025-01",
        readTime: "5 min read",
        title: "The school library system which we never finished!",
        description: "Not every project becomes a success story. Some just become memories in your development journey.",
        url: "write-up-school-library.html",
        sections: [
          {
            heading: "Where it started",
            paragraphs: [
              "Back in 2024, my friend Agastya and I decided to build something for our own school.",
              "At the time, our school's library was moving towards digital management. Traditional Excel spreadsheets were being used for record-keeping, and we thought there was an opportunity to make the process more organised with dedicated software.",
              "Instead of relying on spreadsheets for everything, why not build an actual library management system for our school?",
              "That was where the idea started."
            ]
          },
          {
            heading: "The idea",
            paragraphs: [
              "We wanted to create a desktop application specifically for our school's library.",
              "The goal was to make everyday library operations easier by bringing book records, student information, donations, and issue/return records into one place.",
              "We also wanted it to work completely offline, without depending on an internet connection or cloud services.",
              "It wasn't meant to be some massive software product. We just wanted to build something practical that could help our school's library move beyond traditional Excel-based record-keeping."
            ]
          },
          {
            heading: "What we wanted to build",
            paragraphs: [
              "We had quite a few features in mind:",
              "- Book Management: Register books with their titles, authors, ISBNs, and other details.",
              "- Barcode Generation: Generate unique barcodes for books to make identification easier.",
              "- Barcode Scanning: Scan books during issue and return operations.",
              "- Student Management: Maintain student records using their name, standard, division, and roll number.",
              "- Donation Records: Keep track of books donated to the library and their contributors.",
              "- Issue and Return System: Record which student borrowed a book, when it was issued, and when it was returned.",
              "- Offline Database: Store everything locally without requiring an internet connection.",
              "We wanted to keep it simple and relevant to our school. No unnecessary student contact information or complicated registration processes, just the details needed to manage the library."
            ]
          },
          {
            heading: "The technology behind it",
            paragraphs: [
              "We worked with Python for the application logic, Tkinter for the desktop interface, and SQLite for local database management.",
              "For barcode generation, we used the python-barcode library, with Pillow for image output.",
              "The stack was relatively lightweight, which suited our original idea of building an offline desktop application."
            ]
          },
          {
            heading: "Things didn't go as planned",
            paragraphs: [
              "Well, the idea sounded better than the actual implementation.",
              "As development progressed, we realised that putting together individual features wasn't the same as building a complete, usable application.",
              "The interface was much simpler than what we had originally imagined. Some functionality needed more work, and getting the different components to communicate properly was a bigger task than expected.",
              "Barcode generation introduced additional dependencies, while scanning required its own implementation.",
              "There was also the challenge of making sure student records, book availability, and issue/return transactions worked together correctly.",
              "Eventually, the gap between what we had imagined and what we had actually built became pretty clear.",
              "It wasn't the library management software we had envisioned for our school."
            ]
          },
          {
            heading: "Working together",
            paragraphs: [
              "This was one of our collaborative experiments.",
              "I worked on the project alongside my friend, Agastya. We shared the idea of building something practical for our school's library and explored different ways to bring it to life.",
              "You can check out his portfolio and other work here:",
              "**Agastya Malunjkar**: https://agm024-portfolio.vercel.app/"
            ]
          },
          {
            heading: "Special thanks",
            paragraphs: [
              "A special mention to **Aadvik Pandey**.",
              "The inspiration behind taking the initiative to build something for our school came from him. Even after graduating from our school, he continued to inspire us to create something useful for the school community.",
              "One of his projects, Varta, is a school communication platform designed to make announcements more organised and relevant. Instead of relying on multiple WhatsApp groups, Varta allows teachers to send announcements to specific audiences based on parameters such as standards and roles. It also includes features like passwordless OTP login, real-time updates, rich media support, and multi-parameter search.",
              "The idea behind Varta is to solve a real problem in the school environment through software. Seeing initiatives like this encouraged us to think about what we could build for our own school.",
              "For us, that meant looking at the library and its transition from traditional Excel-based records towards digital management.",
              "Although our project didn't turn out exactly as we had planned, the inspiration behind starting it remains an important part of its story.",
              "Thank you, **Aadvik**, for inspiring us to take this initiative.",
              "You can find him and explore his work here: https://aadvikpandey.com/"
            ]
          },
          {
            heading: "Looking back",
            paragraphs: [
              "It's funny looking back at projects like this.",
              "At the time, we had an idea, opened our editors, started writing code, and tried to solve a real problem in our school.",
              "We didn't have everything figured out, and the final result certainly wasn't what we had pictured. We didn't end up with a finished system that replaced the library's existing workflow.",
              "But I don't think every project needs to turn into a finished product.",
              "Some projects teach you how to approach problems. Others teach you what not to do next time. And some simply remind you how much you've grown since you first started writing code.",
              "This library management system was one of those projects. It started with a simple thought: our school's library was going digital, so why not try building the software for it ourselves?",
              "Started in 2024. Built together. Left behind in 2025. Never revisited since.",
              "**And that's its story.**"
            ]
          }
        ]
      },
      {
        slug: "how-i-started",
        date: "2025",
        datetime: "2025-01",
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