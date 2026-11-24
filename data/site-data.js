/* Rolling Woods HOA Prototype Data & Shared UI Helpers
 * Mirrors data/documents.json and data/meetings.json so the site works cleanly
 * via file:// double-click, local HTTP server, and GitHub Pages without CORS errors.
 */
(function () {
  const DOCUMENTS_DATA = {
    schemaVersion: "1.0",
    syncSource: "Google Drive Auto-Sync Manifest (Add-On 5)",
    generatedAt: "2026-11-23T20:00:00-05:00",
    sourceFolderUrl:
      "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
    categories: [
      { id: "all", label: "All Documents" },
      { id: "governing", label: "Governing Docs" },
      { id: "architectural", label: "Architectural & Exterior" },
      { id: "policies", label: "Policies & Map" },
      { id: "annual", label: "Annual Meetings & Budgets" }
    ],
    documents: [
      {
        id: "doc-arch-guidelines",
        title: "Architectural Guidelines & Instructions",
        category: "architectural",
        fileName: "12.1 - RWHOA Architecture Guidelines-Eff Feb 2024.pdf",
        updatedDate: "2024-02-19",
        badge: "Current • Eff. Feb 2024",
        status: "current",
        driveUrl: "https://drive.google.com/file/d/1B0H-OXKaXVY2WW0oedLgGjGt315N7G08/view",
        summary:
          "Rules, exterior modification standards, 60-day review process, and original printable Request for Architectural Change form (page 12)."
      },
      {
        id: "doc-declarations",
        title: "Declaration of Covenants, Conditions & Restrictions",
        category: "governing",
        fileName: "11.1 - Filed 2002 RWHOA Declarations of Covenants.pdf",
        updatedDate: "2002-01-01",
        badge: "Recorded 2002",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Filed 2002 RWHOA Declaration of Covenants establishing property use, assessments, and architectural control authority."
      },
      {
        id: "doc-bylaws",
        title: "Association Bylaws",
        category: "governing",
        fileName: "10.1 - Bylaws.pdf",
        updatedDate: "2002-01-01",
        badge: "Governing",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "RWHOA governance rules covering Board elections, member voting, quorum, officer duties, and meeting procedures."
      },
      {
        id: "doc-articles",
        title: "Articles of Incorporation",
        category: "governing",
        fileName: "09.1 - 2002 RWHOA Articles of Incorporation.pdf",
        updatedDate: "2002-01-01",
        badge: "Filed 2002",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Virginia State Corporation Commission incorporation record for Rolling Woods Homeowners Association."
      },
      {
        id: "doc-checklist",
        title: "Covenants Conformance Checklist",
        category: "architectural",
        fileName: "04.1 - RWHOA Covenants Conformance Checklist v2015.pdf",
        updatedDate: "2015-01-01",
        badge: "Reference",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Exterior conformance checklist used during property inspections and homeowner self-audits."
      },
      {
        id: "doc-complaint-policy",
        title: "Policy Resolution 02 — Internal Complaint Procedure",
        category: "policies",
        fileName: "13.1 - RWHOA Policy Resolution 02 - Internal Complaint Procedure - Final.pdf",
        updatedDate: "2016-11-22",
        badge: "Policy",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Virginia-mandated formal written complaint procedure and Board review timeline."
      },
      {
        id: "doc-site-plan",
        title: "Rolling Woods Neighborhood Site Plan & Lot Map",
        category: "policies",
        fileName: "16.1 - Rolling Woods HOA Site Plan v2.pdf",
        updatedDate: "2016-11-22",
        badge: "Community Map",
        status: "current",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Subdivision plat showing lot numbers, street boundaries, and RWHOA common areas in Sterling, VA."
      },
      {
        id: "doc-annual-2026-sample",
        title: "2026 Annual Meeting & Budget Package (Sample)",
        category: "annual",
        fileName: "2026 RWHOA Annual Meeting Package (Sample).pdf",
        updatedDate: "2026-01-26",
        badge: "Sample 2026",
        status: "current",
        driveUrl: "https://drive.google.com/file/d/1soq2JnRihBOKsl7Jmr_Ayxl1jUHm8uyC/view?usp=drive_link",
        summary:
          "Example placeholder showing how the 2026 Annual Meeting Notice, Proxy, and Approved Budget appear once synced from Drive."
      },
      {
        id: "doc-annual-2025",
        title: "2025 Annual Meeting Package & Financial Statements",
        category: "annual",
        fileName: "2025 RWHOA Annual Meeting Package.pdf",
        updatedDate: "2025-01-26",
        badge: "2025 Archive",
        status: "current",
        driveUrl: "https://drive.google.com/file/d/1soq2JnRihBOKsl7Jmr_Ayxl1jUHm8uyC/view?usp=drive_link",
        summary:
          "2025 Annual Meeting notice, proxy form, 2024 actuals, 2025 operating budget ($12,500 assessments), and balance sheet."
      },
      {
        id: "doc-bod-refresh",
        title: "Current Board of Directors & CICB Registration",
        category: "policies",
        fileName: "05.1 / 06.1 - Board List & DPOR CICB License (Refresh Pending)",
        updatedDate: "2016-11-22",
        badge: "Refresh Planned",
        status: "archive-review",
        driveUrl:
          "https://drive.google.com/embeddedfolderview?id=0B69cA3joidzXbnU2R0JuanFqeTA&resourcekey=0-1XIdPrTaDHoXp-i1s178Dw#list",
        summary:
          "Existing folder holds 2015–2016 files; flagged for Board refresh before launch to reflect current officers and active Virginia CICB registration."
      }
    ]
  };

  const MEETINGS_DATA = {
    schemaVersion: "1.0",
    syncSource: "Google Drive Auto-Sync Manifest (Add-On 5)",
    generatedAt: "2026-11-23T20:00:00-05:00",
    sourceFolderUrl: "https://drive.google.com/embeddedfolderview?id=1SsYoNgFbOieJRugyUPIwDWVs4nSpRvkX#list",
    upcoming: [
      {
        id: "mtg-2027-01",
        title: "Q1 Board of Directors Meeting (Sample)",
        date: "2027-01-20",
        displayDate: "Wednesday, January 20, 2027",
        time: "7:00 PM EST",
        location: "Virtual via Zoom (link emailed via Google Group 48 hrs prior)",
        agendaStatus: "Agenda posted 7 days prior",
        notes: "Quarterly financial review, 2027 assessment mailing schedule, and ACC submissions."
      },
      {
        id: "mtg-2027-03",
        title: "2027 Annual Homeowners Meeting (Sample)",
        date: "2027-03-31",
        displayDate: "Wednesday, March 31, 2027",
        time: "7:00 PM EDT",
        location: "Virtual via Zoom (register or contact board@rollingwoodshoa.org)",
        agendaStatus: "Annual Package mailed & posted in Feb",
        notes: "Annual budget review, Board elections, and community open forum."
      }
    ],
    archiveByYear: {
      "2026 (Sample)": [
        {
          date: "2026-10-21",
          title: "Q4 Board Meeting Agenda & Approved Minutes (Sample)",
          type: "Agenda & Minutes",
          url: "#meetings",
          isSample: true
        },
        {
          date: "2026-07-15",
          title: "Q3 Board Meeting Agenda & Approved Minutes (Sample)",
          type: "Agenda & Minutes",
          url: "#meetings",
          isSample: true
        },
        {
          date: "2026-03-31",
          title: "2026 Annual Meeting Minutes (Sample)",
          type: "Annual Meeting",
          url: "#meetings",
          isSample: true
        }
      ],
      "2023 (Existing Live File)": [
        {
          date: "2023-04-12",
          title: "RWHOA BOD Meeting Agenda 20230412 - Final.pdf",
          type: "Agenda",
          url: "https://drive.google.com/embeddedfolderview?id=1SsYoNgFbOieJRugyUPIwDWVs4nSpRvkX#list",
          isSample: false
        }
      ]
    }
  };

  const ANNOUNCEMENTS = [
    {
      id: "ann-1",
      tag: "Community Notice (Sample)",
      date: "November 2026",
      title: "2027 Assessment Schedule & Digital Architectural Requests Preview",
      body: "Annual assessment notices are mailed each January and due in late February. Neighbors can also subscribe to rwhoa-announcements to receive meeting Zoom links, winter storm reminders, and community updates directly by email."
    },
    {
      id: "ann-2",
      tag: "Home Sales & Closings",
      date: "Virginia Law",
      title: "Updated Virginia Resale Certificate Request Process ($100 Fee)",
      body: "Sellers, listing agents, and settlement companies can submit Resale Certificate requests online with clear PO Box 753 check instructions and automatic 14-calendar-day Board tracking under Va. Code § 55.1-2307."
    }
  ];

  window.RWHOA_DATA = {
    hoa: {
      name: "Rolling Woods Homeowners Association",
      shortName: "RWHOA",
      location: "Sterling, Virginia",
      email: "board@rollingwoodshoa.org",
      poBox: "PO Box 753, Sterling, VA 20167-0753",
      googleGroupUrl: "https://groups.google.com/a/rollingwoodshoa.org/g/rwhoa-announcements",
      googleGroupSubscribe:
        "mailto:rwhoa-announcements+subscribe@rollingwoodshoa.org?subject=Join%20RWHOA%20Announcements",
      facebookUrl: "https://www.facebook.com/groups/206367492726275",
      resaleFee: 100
    },
    announcements: ANNOUNCEMENTS,
    documents: DOCUMENTS_DATA,
    meetings: MEETINGS_DATA
  };

  window.renderRwhoaLogo = function (options) {
    const opts = options || {};
    const size = opts.size || 64;
    const frame = opts.frame || "var(--logo-frame, #1A1D1B)";
    const pine = opts.pine || "var(--logo-pine, #1B3B2B)";
    const bark = opts.bark || "var(--logo-bark, #6B4423)";
    const highlight = opts.highlight || "var(--logo-highlight, #F6F3EC)";
    const woodcut = Boolean(opts.woodcut);
    const fCol = woodcut ? "#141614" : frame;
    const pCol = woodcut ? "#141614" : pine;
    const bCol = woodcut ? "#141614" : bark;
    const hCol = woodcut ? "#F3EFE6" : highlight;

    return (
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' +
      size +
      '" height="' +
      size +
      '" role="img" aria-label="Rolling Woods HOA pine branch and pinecone logo" style="display:block;flex-shrink:0;">' +
      '<rect x="11" y="11" width="98" height="98" rx="' +
      (woodcut ? "0.5" : "1") +
      '" fill="none" stroke="' +
      fCol +
      '" stroke-width="3.2" stroke-linecap="square"/>' +
      '<g fill="none" stroke="' +
      pCol +
      '" stroke-linecap="round">' +
      '<g stroke-width="1.65">' +
      '<path d="M36 37 C26 24, 21 15, 16 6"/><path d="M37 36 C30 22, 26 14, 23 5"/>' +
      '<path d="M38 37 C34 23, 33 14, 32 6"/><path d="M39 38 C39 24, 41 15, 43 7"/>' +
      '<path d="M35 39 C22 30, 15 24, 7 17"/><path d="M34 40 C21 34, 14 31, 6 27"/>' +
      '<path d="M34 42 C22 40, 15 39, 8 38"/><path d="M40 39 C44 26, 48 18, 52 10"/>' +
      "</g>" +
      '<g stroke-width="1.65">' +
      '<path d="M55 50 C63 34, 72 22, 85 12"/><path d="M56 51 C67 37, 79 27, 94 18"/>' +
      '<path d="M57 52 C70 41, 84 33, 102 25"/><path d="M58 53 C73 46, 88 40, 108 34"/>' +
      '<path d="M59 54 C76 50, 92 47, 112 43"/><path d="M60 55 C77 54, 94 53, 113 51"/>' +
      '<path d="M54 49 C59 32, 65 20, 74 9"/><path d="M53 48 C55 31, 59 19, 64 7"/>' +
      "</g>" +
      '<g stroke-width="1.6">' +
      '<path d="M76 74 C88 79, 98 85, 111 93"/><path d="M75 75 C85 83, 95 91, 106 102"/>' +
      '<path d="M74 76 C82 86, 89 96, 97 109"/><path d="M72 77 C77 88, 82 99, 86 112"/>' +
      '<path d="M70 78 C71 89, 73 100, 74 113"/><path d="M68 77 C64 88, 62 98, 60 110"/>' +
      '<path d="M77 73 C90 74, 101 76, 113 80"/>' +
      "</g></g>" +
      '<path d="M18 21 L24 18 L103 95 L98 100 Z" fill="' +
      bCol +
      '" stroke="' +
      fCol +
      '" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<g stroke="' +
      hCol +
      '" stroke-width="1" stroke-linecap="round" opacity="0.6">' +
      '<path d="M27 25 L35 33"/><path d="M44 42 L53 51"/><path d="M62 60 L72 70"/><path d="M81 79 L91 89"/>' +
      "</g>" +
      '<g transform="translate(41 70) rotate(24)">' +
      '<ellipse cx="0" cy="2" rx="7.5" ry="17" fill="' +
      fCol +
      '"/>' +
      '<g fill="' +
      bCol +
      '" stroke="' +
      (woodcut ? hCol : fCol) +
      '" stroke-width="1.15" stroke-linejoin="round">' +
      '<path d="M-2 -17 L-11.5 -12 L-8.5 -7.5 L-1 -11 Z"/><path d="M2 -17 L11.5 -12 L8.5 -7.5 L1 -11 Z"/>' +
      '<path d="M-5 -14 L0 -18.5 L5 -14 L3.5 -9 L-3.5 -9 Z"/>' +
      '<path d="M-5 -10 L-16 -5 L-13 0.5 L-3.5 -4.5 Z"/><path d="M5 -10 L16 -5 L13 0.5 L3.5 -4.5 Z"/>' +
      '<path d="M-8.5 -8.5 L-3 -12 L1.5 -6 L-4.5 -3 Z"/><path d="M8.5 -8.5 L3 -12 L-1.5 -6 L4.5 -3 Z"/>' +
      '<path d="M-6 -2 L-18 2.5 L-14.5 8 L-4 3 Z"/><path d="M6 -2 L18 2.5 L14.5 8 L4 3 Z"/>' +
      '<path d="M-9 -1 L-2.5 -4.5 L2 2.5 L-5 5.5 Z"/><path d="M9 -1 L2.5 -4.5 L-2 2.5 L5 5.5 Z"/>' +
      '<path d="M-5 5.5 L-14.5 10.5 L-11 15.5 L-3 10.5 Z"/><path d="M5 5.5 L14.5 10.5 L11 15.5 L3 10.5 Z"/>' +
      '<path d="M-5.5 7 L0 3.5 L5.5 7 L3.5 13 L-3.5 13 Z"/>' +
      '<path d="M-4 13 L-9.5 18.5 L-5.5 21.5 L-1 16.5 Z"/><path d="M4 13 L9.5 18.5 L5.5 21.5 L1 16.5 Z"/>' +
      '<path d="M-3.5 15 L0 23.5 L3.5 15 L0 12.5 Z"/>' +
      "</g>" +
      (woodcut
        ? ""
        : '<g fill="none" stroke="' +
          hCol +
          '" stroke-width="0.95" stroke-linecap="round" opacity="0.82">' +
          '<path d="M-10.5 -11.5 L-8 -8"/><path d="M10.5 -11.5 L8 -8"/>' +
          '<path d="M-15 -4.5 L-12.5 -0.2"/><path d="M15 -4.5 L12.5 -0.2"/>' +
          '<path d="M-17 3 L-14 7.2"/><path d="M17 3 L14 7.2"/>' +
          '<path d="M-13.5 11 L-10.5 14.8"/><path d="M13.5 11 L10.5 14.8"/>' +
          '<path d="M-4 4 L0 5.5 L4 4"/><path d="M-4.5 10.5 L0 12.2 L4.5 10.5"/>' +
          "</g>") +
      "</g>" +
      '<g transform="translate(80 55) rotate(-20)">' +
      '<ellipse cx="0" cy="0" rx="5.5" ry="11.5" fill="' +
      fCol +
      '"/>' +
      '<g fill="' +
      bCol +
      '" stroke="' +
      (woodcut ? hCol : fCol) +
      '" stroke-width="1.1" stroke-linejoin="round">' +
      '<path d="M-1.5 -12.5 L-9 -8.5 L-6.5 -4.5 L-0.5 -7.5 Z"/><path d="M1.5 -12.5 L9 -8.5 L6.5 -4.5 L0.5 -7.5 Z"/>' +
      '<path d="M-4 -10 L0 -14 L4 -10 L2.5 -6 L-2.5 -6 Z"/>' +
      '<path d="M-4 -5.5 L-13.5 -1 L-10.5 3.5 L-2.5 -0.5 Z"/><path d="M4 -5.5 L13.5 -1 L10.5 3.5 L2.5 -0.5 Z"/>' +
      '<path d="M-5 -4 L0 -7 L5 -4 L3.5 1.5 L-3.5 1.5 Z"/>' +
      '<path d="M-4 1.5 L-12.5 5.5 L-9.5 10 L-2.5 5.5 Z"/><path d="M4 1.5 L12.5 5.5 L9.5 10 L2.5 5.5 Z"/>' +
      '<path d="M-4.5 2.5 L0 -0.5 L4.5 2.5 L3 8 L-3 8 Z"/>' +
      '<path d="M-3 8 L-7.5 12.5 L-4 14.5 L-0.5 10.5 Z"/><path d="M3 8 L7.5 12.5 L4 14.5 L0.5 10.5 Z"/>' +
      '<path d="M-2.8 9.5 L0 16 L2.8 9.5 L0 7.5 Z"/>' +
      "</g>" +
      (woodcut
        ? ""
        : '<g fill="none" stroke="' +
          hCol +
          '" stroke-width="0.9" stroke-linecap="round" opacity="0.82">' +
          '<path d="M-12.5 -0.8 L-10 3"/><path d="M12.5 -0.8 L10 3"/>' +
          '<path d="M-11.5 5.8 L-9 9.2"/><path d="M11.5 5.8 L9 9.2"/>' +
          '<path d="M-3.5 0.5 L0 2 L3.5 0.5"/><path d="M-3 6.5 L0 8 L3 6.5"/>' +
          "</g>") +
      "</g></svg>"
    );
  };

  window.renderPrototypeBar = function (activeId, rootPrefix) {
    const p = rootPrefix || "../";
    const links = [
      { id: "hub", label: "Review Hub", href: p + "index.html" },
      { id: "c1", label: "1: Modern Heritage", href: p + "concepts/concept-1-heritage.html" },
      { id: "c2", label: "2: Warm Organic", href: p + "concepts/concept-2-organic.html" },
      { id: "c3", label: "3: Crisp Civic", href: p + "concepts/concept-3-civic.html" },
      { id: "c4", label: "4: Timber & Ink", href: p + "concepts/concept-4-woodcut.html" },
      { id: "c5", label: "5: Evergreen Birch", href: p + "concepts/concept-5-evergreen-birch.html" },
      { id: "acc", label: "ACC Forms (1 vs 4)", href: p + "forms/acc-comparison.html" },
      { id: "resale", label: "Resale Form ($100)", href: p + "forms/resale-certificate.html" },
      { id: "guide", label: "Option A vs C Guide", href: p + "docs/architecture-guide.html" }
    ];

    const style =
      "<style>" +
      "#prototype-bar{background:#121614;color:#F3EFE6;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:12px;border-bottom:1px solid #2E3A34;position:relative;z-index:9999;}" +
      "#prototype-bar .pb-inner{max-width:1320px;margin:0 auto;padding:7px 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;}" +
      "#prototype-bar .pb-label{font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#B8C9BE;font-size:11px;display:flex;align-items:center;gap:6px;}" +
      "#prototype-bar .pb-links{display:flex;flex-wrap:wrap;gap:5px;align-items:center;}" +
      "#prototype-bar a{color:#E4ECE7;text-decoration:none;padding:4px 9px;border-radius:5px;border:1px solid #2C3832;background:#1A221E;transition:all .15s;white-space:nowrap;}" +
      "#prototype-bar a:hover{background:#263830;border-color:#4C6B5C;}" +
      "#prototype-bar a.active{background:#215644;border-color:#74A88E;color:#FFFFFF;font-weight:600;}" +
      "#prototype-bar .pb-hide{background:transparent;color:#B8C9BE;border:1px solid #394840;border-radius:5px;padding:4px 8px;cursor:pointer;font-size:11px;}" +
      "#prototype-bar .pb-hide:hover{color:#fff;border-color:#74A88E;}" +
      "#pb-restore{position:fixed;bottom:14px;right:14px;z-index:9999;display:none;background:#121614;color:#F3EFE6;border:1px solid #4C6B5C;border-radius:999px;padding:7px 13px;font:600 12px system-ui,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.28);}" +
      "@media print{#prototype-bar,#pb-restore{display:none !important;}}" +
      "</style>";

    const navHtml = links
      .map(function (l) {
        return (
          '<a href="' +
          l.href +
          '" class="' +
          (l.id === activeId ? "active" : "") +
          '">' +
          l.label +
          "</a>"
        );
      })
      .join("");

    const barHtml =
      style +
      '<div id="prototype-bar" role="region" aria-label="Prototype Switcher">' +
      '<div class="pb-inner">' +
      '<div class="pb-label"><span>RWHOA Prototype</span></div>' +
      '<div class="pb-links">' +
      navHtml +
      '<button type="button" class="pb-hide" id="pb-hide-btn" title="Hide preview bar">Hide Bar</button>' +
      "</div></div></div>" +
      '<button type="button" id="pb-restore">Show Prototype Bar</button>';

    const container = document.getElementById("prototype-bar-mount");
    if (container) {
      container.innerHTML = barHtml;
      var bar = document.getElementById("prototype-bar");
      var hideBtn = document.getElementById("pb-hide-btn");
      var restoreBtn = document.getElementById("pb-restore");
      if (hideBtn && restoreBtn && bar) {
        hideBtn.addEventListener("click", function () {
          bar.style.display = "none";
          restoreBtn.style.display = "inline-block";
        });
        restoreBtn.addEventListener("click", function () {
          bar.style.display = "block";
          restoreBtn.style.display = "none";
        });
      }
    }
  };
})();
