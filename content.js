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
      href: "write-up-migration.html"
    },
    {
      kind: "Write up",
      title: "A spreadsheet beat my first build for a year",
      meta: "Aug 2026",
      href: "write-up-spreadsheet.html"
    },
    {
      kind: "Work",
      title: "Plot, booking and rosters for three climbing gyms",
      meta: "2025",
      href: "case-plot.html"
    }
  ],

  projects: [
    {
      slug: "plot",
      name: "Plot",
      description: "Booking, waitlists and door lists for climbing gyms. Replaced the shared spreadsheet that three gyms had been running for years.",
      note: "The front desk stopped phoning me on Saturdays. That was the goal.",
      stack: "TypeScript, Postgres",
      year: "2025",
      caseStudy: "case-plot.html",
      sections: [
        {
          heading: "What was broken",
          paragraphs: [
            "Three gyms kept bookings in one shared spreadsheet. Every cancellation was a row somebody had to delete by hand, and the waitlist lived in a second tab that went stale by lunch.",
            "Nobody wanted a new system. They wanted the spreadsheet to stop being the system."
          ]
        },
        {
          heading: "What I built",
          paragraphs: [
            "A booking flow with a real waitlist, door lists that print in the order the desk needs, and a member view that works on a phone in a lobby with weak signal.",
            "I kept the import from the old sheet, so the first week was a migration rather than a big-bang switch."
          ]
        },
        {
          heading: "What changed",
          paragraphs: [
            "The Saturday phone calls stopped. The desk opens the door list once and it is right. The gyms still export a CSV whenever they want, because spreadsheets are good at some things."
          ]
        }
      ]
    },
    {
      slug: "waybill",
      name: "Waybill",
      description: "Load board and proof of delivery for a regional courier. Built to survive warehouse signal, so it queues every scan and syncs when it can.",
      note: "",
      stack: "React, Go, SQLite",
      year: "2024",
      caseStudy: "case-waybill.html",
      sections: [
        {
          heading: "What was broken",
          paragraphs: [
            "Proof of delivery was a paper form that spent two days in a van before anyone could invoice it. The office reconciled by phone, and the driver kept a second list in a notebook."
          ]
        },
        {
          heading: "What I built",
          paragraphs: [
            "A scan-first app that saves every action locally and syncs when the van gets signal. Conflicts are resolved per load, not per device, so the office sees one history.",
            "The interface is deliberately dull: large buttons, no modal chains, and no dependency on a perfect connection."
          ]
        },
        {
          heading: "What changed",
          paragraphs: [
            "Invoicing moved from Tuesday to the same evening. The warehouse stopped keeping a paper backup, and the notebook stayed in the van out of habit."
          ]
        }
      ]
    },
    {
      slug: "fieldnote",
      name: "Fieldnote",
      description: "Offline site notes for a building surveyor. Photos, measurements and a finished report from a phone with no signal.",
      note: "",
      stack: "Svelte, IndexedDB",
      year: "2023",
      caseStudy: "case-fieldnote.html",
      sections: [
        {
          heading: "What was broken",
          paragraphs: [
            "A surveyor took photos and measurements on site, then retyped them at night. Half the retyping was fixing numbers that were already written down correctly."
          ]
        },
        {
          heading: "What I built",
          paragraphs: [
            "An offline notebook where a photo, a dimension and a voice note attach to the same record. The report exports as a clean document from the phone before it leaves the site."
          ]
        },
        {
          heading: "What changed",
          paragraphs: [
            "The report goes out the same day. The retyping is gone, and the photos arrive in the order they were taken."
          ]
        }
      ]
    }
  ],

  writeUps: {
    lead: {
      slug: "migration",
      date: "Nov 2026",
      readTime: "8 min read",
      title: "The migration that took three weekends",
      description: "The plan was right. The execution still cost a month of Saturdays, and two of them were my own fault. A Postgres migration that should have been a one-way door, and the three things I would do in a different order next time.",
      url: "write-up-migration.html",
      sections: [
        {
          heading: "The plan",
          paragraphs: [
            "We wrote the migration on a whiteboard and it looked simple: copy the old tables, run both writes for a week, switch the read path, delete the old code. Three weekends, with a rollback at every step.",
            "The plan was right. That is the annoying part. What I underestimated was how much of the app had learned to live with the old shape of the data."
          ]
        },
        {
          heading: "Where it went wrong",
          paragraphs: [
            "Two exports used a timestamp with no timezone. Everything looked fine in the office and an hour off in the gym's booking calendar. I fixed the data before I fixed the exporter, so the same bug came back the next night.",
            "The other mistake was mine alone: I let the dual-write period run for a week without checking a diff. By the time I did, there were eleven records that existed in one database only."
          ]
        },
        {
          heading: "What I would change",
          paragraphs: [
            "Write the diff check before the dual write. Run the old and new exports side by side on real data from day one. And treat timezone as a schema decision, not a formatting detail.",
            "The migration is done now. Nobody notices it, which is the compliment these things get."
          ]
        }
      ]
    },
    more: [
      {
        slug: "spreadsheet",
        date: "Aug 2026",
        datetime: "2026-08",
        readTime: "6 min read",
        title: "A spreadsheet beat my first build for a year",
        description: "What the gym kept doing that my app made hard, and what I copied back from the spreadsheet.",
        url: "write-up-spreadsheet.html",
        sections: [
          {
            heading: "What the sheet did well",
            paragraphs: [
              "You could sort it, print it, hand it to a colleague and get it back with edits. None of that was in my first version, and all of it mattered on a Saturday morning.",
              "I had built the tidy model. The gym had built the workflow."
            ]
          },
          {
            heading: "What I copied back",
            paragraphs: [
              "A printable door list, bulk edits for a whole class, and an undo that goes further than one action. Each one felt like a small admission and each one got used immediately."
            ]
          },
          {
            heading: "The part I got wrong",
            paragraphs: [
              "I treated the spreadsheet as the thing to replace. It was really the specification, written by the people who had to live with the result."
            ]
          }
        ]
      },
      {
        slug: "colors",
        date: "Apr 2026",
        datetime: "2026-04",
        readTime: "5 min read",
        title: "Three colors is a design system",
        description: "Small teams need rules they can remember, not a token file with two hundred entries.",
        url: "write-up-colors.html",
        sections: [
          {
            heading: "Three colors, one rule",
            paragraphs: [
              "Paper, ink and one accent. If a fourth color turns up, it has to explain what the other three cannot. Most of the time it cannot.",
              "A rule you can remember gets followed. A token file with two hundred entries gets forked."
            ]
          },
          {
            heading: "What stopped working",
            paragraphs: [
              "The accent only appears on actions and the current page. Once it is decoration as well, it stops meaning anything, and the interface needs a fourth color to shout."
            ]
          },
          {
            heading: "Keep it small",
            paragraphs: [
              "This is not a statement about taste. It is a way to keep a small site consistent when the person editing it is tired."
            ]
          }
        ]
      },
      {
        slug: "partial-writes",
        date: "Jan 2026",
        datetime: "2026-01",
        readTime: "7 min read",
        title: "Partial writes on a warehouse floor",
        description: "Why Waybill queues every scan, and what it took to make sync behave for one courier.",
        url: "write-up-partial-writes.html",
        sections: [
          {
            heading: "The failure we designed for",
            paragraphs: [
              "A scan that does not reach the server is not a failed delivery. It is a delivery the server has not heard about yet. That distinction drove the whole design.",
              "We assumed every device would lose signal at the worst moment, usually halfway through a load."
            ]
          },
          {
            heading: "Queue everything",
            paragraphs: [
              "Every scan goes to a local queue first and syncs in order when the connection returns. The office sees one history per load, with the device that made each change attached.",
              "Conflicts are rare because the work is ordered. When they happen, the warehouse record wins and the driver gets a note rather than a silent overwrite."
            ]
          },
          {
            heading: "Sync is a feature",
            paragraphs: [
              "The status line in the app says what is waiting to sync. Drivers watch it. It is the most-used feature we never planned."
            ]
          }
        ]
      }
    ]
  }
};
