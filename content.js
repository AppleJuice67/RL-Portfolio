/*
  ALL SITE CONTENT LIVES HERE.
  To update the site, edit this file. Layout code never needs to change.

  How to update later:
  - New job or milestone: add an object to `journey` (newest last).
  - Started a new job? Add it to `journey` with status "current". Later, mark the old one "done".
    Add real details only: what you actually did.
  - Want to add a goal later? Add a journey entry with status "future" and kind "goal".
  - Don't have a link yet? Leave it as null and it will not be shown.

  status: "done" | "current" | "upcoming" | "future"
  kind:   "education" | "internship" | "work" | "self-study" | "goal"
*/
window.SITE = {
  name: "Rommel Laman",
  role: "Technical Writer",
  headline: "I write procedures, guides and reports that people can follow.",
  intro:
    "I'm Rommel, a technical writer with a Computer Engineering degree. I have written technical reports on industrial equipment, trained interns on the process, and built a few apps of my own. That background helps me follow the work I write about.",

  // One line about right now. Update when your situation changes.
  status: "Available now · Quezon City, Philippines",

  contact: {
    email: "rmmllaman@gmail.com",
    github: "https://github.com/AppleJuice67",
    linkedin: "https://www.linkedin.com/in/rommel-laman-5268a531a/",
    // Messaging apps. whatsapp can be a wa.me link or a number; viber is a number with the country code. Empty means the card stays hidden.
    whatsapp: "https://wa.me/qr/UUPHSG7N4RM3L1", // a WhatsApp chat link (from your QR code), so your number is not printed on the page
    viber: "+63 993 310 7280",
    // Shown in the contact card at the bottom of the page.
    availability: "Available now for technical writing work",
    // What you are looking for. Shown in the contact card. Change a value when your situation changes.
    seeking: [
      { label: "Work", value: "Full-time, part-time, freelance or contract" },
      { label: "Where", value: "Remote, hybrid or on-site" },
      { label: "Start", value: "Immediately" },
    ],
    location: "Quezon City, Philippines",
    timezone: "Asia/Manila",
    // The reply buttons in the contact card. "via" is email, linkedin or github.
    steps: [
      { via: "email", text: "Email" },
      { via: "linkedin", text: "LinkedIn" },
      { via: "whatsapp", text: "WhatsApp" },
      { via: "viber", text: "Viber" },
    ],
    pitch: "A project, an idea, or a process that is hard to follow? Tell me what you have in mind and we will work it out together.",
    greeting: "Hi, I\u2019m Rommel. What are you working on?",
    notes: "https://applejuice67.github.io/blog_app/",
  },

  // Sections appear in the navigation only when ready is true.
  nav: [
    { label: "Home", href: "#top", ready: true },
    { label: "Projects", href: "#work", ready: true },
    { label: "About", href: "#about", ready: true },
    { label: "Experience", href: "#journey", ready: true },
    { label: "Contact", href: "#contact", ready: true },
  ],

  // The five moments of the hero drawing: I explore. I learn. I build. I document. I grow.
  moments: [
    { verb: "Explore", scene: "study", time: "08:12", line: "I start with questions about any subject: what it is, who uses it, and where people get stuck.", do: "Read what already exists and watch how people use it.", check: "Write down what I do not understand yet.", out: "A list of open questions." },
    { verb: "Learn", scene: "learn", time: "10:40", line: "I learn by doing and write it down. Each subject becomes the foundation for the next task.", do: "Read it, try it myself, take notes.", check: "Explain it back in my own words.", out: "Clear notes I can reuse." },
    { verb: "Build", scene: "build", time: "13:05", line: "I come from a building background, so I understand much of what engineers and developers are doing.", do: "Make a small version that works.", check: "Run it the way a new user would.", out: "Something working, and its rough edges." },
    { verb: "Document", scene: "document", time: "15:30", line: "I turn what I know into steps other people can follow.", do: "Turn it into numbered steps in plain language.", check: "Follow the steps exactly as written.", out: "A procedure someone else can use." },
    { verb: "Grow", scene: "grow", time: "18:10", line: "Each chapter adds a skill I can use in the next one.", do: "Review what worked and what did not.", check: "Note what I would do differently.", out: "A skill for the next task." },
  ],
  defaultMoment: 3,

  /*
    Skills, with honest levels. Promote an item (for example from "foundation" to "projects" to "work")
    only when it is true. Levels:
      work       used in a job or internship
      projects   used in something I built
      foundation studied, can use with reference
  */
  skills: {
    title: "From a rough note to clear steps.",
    levels: {
      work: "Used at work",
      projects: "Used in my projects",
      foundation: "Foundation",
    },
    // What I write, grouped by where the evidence is. "projects" links open that project; "section" links jump to a part of this page.
    writingGroups: {
      work: { title: "At work", sub: "Analog Devices" },
      projects: { title: "In my projects" },
      foundation: { title: "Sample" },
    },
    writing: [
      { name: "Technical reports", level: "work" },
      { name: "Documenting issues, fixes and workarounds", level: "work" },
      { name: "Training interns on processes", level: "work" },
      { name: "User guides and quick-starts", level: "projects", links: [{ text: "RL Notes guide", href: "guides/rl-notes.html", gated: "rlnotes" }, { text: "Cherry Water guide", href: "guides/cherry-water.html", gated: "cherry" }, { text: "RL Notes", project: "RL Notes" }, { text: "Cherry Water", project: "Cherry Water" }] },
      { name: "Process documentation and SOPs", level: "foundation", links: [{ text: "Read the sample procedure", section: "writing" }] },
    ],
    demo: {
      title: "Make it followable",
      hint: "An example I wrote for this site: the same troubleshooting advice, before and after.",
      before: "first check the cable is plugged in, or wifi is on. if still nothing restart the pc. then run ipconfig /all, if the ip starts with 169.254 it didnt get an address so do ipconfig /release then /renew. still no? send the network guy what u tried",
      steps: [
        "Check the connection. For a wired connection, make sure the cable is firmly plugged in. For Wi-Fi, confirm it is on and joined to the right network.",
        "Restart the computer.",
        "Open Command Prompt and run ipconfig /all. If the IPv4 address starts with 169.254, the computer did not get an address from the network.",
        "Run ipconfig /release, then ipconfig /renew.",
        "Still offline? Send the network administrator the results of steps 3 and 4.",
      ],
    },
    // Tools I use. Logos live in assets/logos (supplied by the owner; Gemini from Simple Icons). Icon names are the fallback if a logo is missing.
    toolsTitle: "Tools I use.",
    tools: [
      { group: "Documents and design", items: [
        { name: "Word", icon: "doc", logo: "assets/logos/word.png" }, { name: "Excel", icon: "table", logo: "assets/logos/excel.png" },
        { name: "Canva", icon: "frame", logo: "assets/logos/canva.png" }, { name: "SharePoint", icon: "folder", logo: "assets/logos/sharepoint.png" },
      ]},
      { group: "AI assistants", items: [
        { name: "Gemini", icon: "spark", logo: "assets/logos/gemini.svg" }, { name: "ChatGPT", icon: "chat", logo: "assets/logos/chatgpt.png" },
        { name: "Claude", icon: "burst", logo: "assets/logos/claude.png" }, { name: "Copilot", icon: "stars", logo: "assets/logos/copilot.png" },
      ]},
      { group: "Software and code", note: "Foundation: React, Java, PHP, C++, SQL", items: [
        { name: "JavaScript", icon: "doc", logo: "assets/logos/javascript.svg" }, { name: "HTML and CSS", icon: "doc", logo: "assets/logos/html.svg" },
        { name: "Flutter and Dart", icon: "doc", logo: "assets/logos/flutter.svg" }, { name: "Supabase", icon: "doc", logo: "assets/logos/supabase.svg" },
      ]},
    ],
    // Smaller supporting skills, shown as a plain row under the cards.
    toolsMore: [
      { label: "IT support", items: ["Troubleshooting and diagnostics", "Basic networking", "PC and laptop setup"] },
      { label: "Hardware", items: ["Arduino", "ESP32", "Raspberry Pi", "Microprocessors and embedded basics"] },
    ],
  },

  about: {
    statement: "I find out how things work, then write it down so others can use it.",
    paragraphs: [
      "I\u2019m a Computer Engineering graduate from the Technological University of the Philippines, Manila (Class of 2025). Engineering taught me how systems work. I enjoy understanding a problem, solving it, and organizing what I learn.",
      "Each step since then has added something I use in technical writing. An IT helpdesk internship showed me where users get stuck. At Analog Devices I worked with equipment in an industrial setting, prepared technical reports, fixed and documented equipment issues, and trained interns. Then I built software projects of my own, which gave me a developer\u2019s view of the products I will be writing about.",
      "Technical writing is my current direction. It lets me use both sides of my background: understanding how things work, and explaining them clearly.",
    ],
    motto: "A curious mind, a versatile skill set, and a builder\u2019s mindset.",
    photo: "assets/rommel.jpg",
    photoAlt: "Portrait of Rommel Laman, smiling, seated on a wide stone staircase",
  },

  // Card in the hero. General, not tied to any employer.
  heroCard: {
    parts: { title: "Names the task", before: "Before you start", steps: "One action per step", result: "Expected result" },
    title: "Reset your password",
    before: "You need access to the email address on your account.",
    steps: ["Select Forgot password on the sign-in page.", "Enter your email address and select Send link.", "Open the email and select the link inside."],
    result: "You see the sign-in page with a new password saved.",
    cta: "See how I work", href: "#how",
    caption: "A made-up example, marked up to show the parts.",
  },

  // How I write: five rules, each with a before and after. General examples.
  rules: {
    title: "How I write.",
    lede: "Five habits I check every document against.",
    items: [
      { name: "Plain words", before: "Utilise the interface to initiate the process.", after: "Select Start.", why: "Short, common words are faster to read and easier to translate." },
      { name: "One action per step", before: "Open the settings menu, go to the network tab, enter the password and save it.", after: ["Open the settings menu.", "Select the Network tab.", "Enter the password.", "Select Save."], why: "A reader can do one thing, look back, and find their place." },
      { name: "Active voice", before: "The form must be submitted by the manager.", after: "The manager submits the form.", why: "It says who does the work." },
      { name: "One term for one thing", before: "Select Save. If the changes are not stored, check the Submit button.", after: "Select Save. If the changes are not saved, select Save again.", why: "Two names make a reader wonder if there are two things." },
      { name: "Say what happens next", before: "Select Send.", after: "Select Send. A confirmation message appears on the screen.", why: "It tells the reader the step worked." },
    ],
  },

  // What I Do (no longer shown: merged into How I work). Kept for reference.
  // What I Do. Three rows; the figure beside them changes pose with the open row. Facts only.
  does: {
    title: "What I Do.",
    lede: "Four things I spend my time on: studying the subject, writing it down, building to understand, and learning.",
    rows: [
      { key: "study", verb: "Study", tag: "Research before writing",
        line: "I learn the subject first, so what I write is accurate.",
        items: [
          "Read the specs, existing documents and source material.",
          "Talk to the people who build and use the product.",
          "Use the product or follow the process myself.",
          "Note the terms, gaps and open questions before drafting.",
        ] },
      { key: "document", verb: "Document", tag: "Procedures, guides and reports",
        line: "A good procedure follows the same path, whatever the subject.",
        items: [
          "Define the audience and what they need to get done.",
          "Break the task into short, numbered steps, one action each.",
          "Add the warnings, prerequisites and expected results.",
          "Test the steps by following them exactly as written.",
          "Review with an expert, then publish and keep it current.",
        ],
        link: { text: "Read a writing sample", href: "#writing", needs: "writing" } },
      { key: "build", verb: "Build", tag: "Hands-on, so I can follow the people I write with",
        line: "I come from a building background, so I understand much of what engineers and developers are doing.",
        items: [
          "I can read technical work and see what it is trying to do.",
          "That lets me ask better questions and spot what is missing.",
          "RL Notes, a notes app built with Flutter, Dart and Supabase",
          "Cherry Water Management System",
          "This portfolio, written in plain HTML, CSS and JavaScript",
        ],
        link: { text: "See the projects", href: "#work" } },
      { key: "learn", verb: "Learn", tag: "A foundation for the next task",
        line: "A technical writer makes things that are hard to follow easy to follow.",
        items: [
          "Each subject I study adds to the foundation I bring to the next job or task.",
          "Knowing how things are built carries over to new products and teams.",
          "The loop stays the same: understand, write, check.",
        ] },
    ],
  },

  // Older strip of evidence tiles (no longer shown on the page). Each item links to a real section.
  proof: [
    { title: "A sample procedure", line: "Roles, numbered steps and a decision flowchart, in a fictional example.", href: "#writing", preview: "sample" },
    { title: "A rough note made clear", line: "Try the before and after demo.", href: "#skills", preview: "demo" },
    { title: "Apps I built", line: "RL Notes on desktop and phone, plus the Cherry Water app.", href: "#work", preview: "assets/shot-rlnotes-devices.jpg" },
  ],

  // The user guides (guides/*.html), keyed by project id. Set approved to true only after you have read a guide,
  // fixed anything that is wrong, and agree it is your writing. While it is false, the links to it show only on localhost.
  guides: {
    rlnotes: { title: "Read the user guide", href: "guides/rl-notes.html", approved: false },
    cherry: { title: "Read the user guide", href: "guides/cherry-water.html", approved: false },
  },

  // Projects. Leave live or repo as null if there is no link yet.
  work: [
    {
      id: "rlnotes",
      name: "RL Notes",
      kind: "Personal journal",
      summary: "I first made this blog app as a challenge for a Flutter developer application, while I was still new to Flutter and Supabase. I did not get the job, but I enjoyed what I learned, so I kept studying and turned it into my personal blog.",
      stack: ["Flutter", "Dart", "Supabase"],
      live: "https://applejuice67.github.io/blog_app/",
      image: "assets/shot-rlnotes-devices.jpg",
      imageSize: [1280, 560],
      imageAlt: "RL Notes shown on a laptop screen and on a phone: a headline, a search box, category filters and a featured story.",
      features: [
        { title: "What it does", items: [
          "Stories sorted into Career, Projects, Ideas, Perspectives and Life.",
          "Search and category filters to find a story.",
          "A short \u201Cnow\u201D note about what I am working on.",
          "Two looks to choose from, RL Notes and Bugle, plus dark mode.",
          "A text-size control while you read a story.",
          "Works on a computer and on a phone.",
        ] },
      ],
      guide: { title: "Quick start", steps: [
        "Open RL Notes in a browser, on a computer or a phone. The first load can take a few seconds.",
        "Read the \u201CNow\u201D note to see what I am working on.",
        "Pick a topic with the filters: All, Career, Projects, Ideas, Perspectives or Life.",
        "Type in the search box to find a story. Search and filters work together.",
        "Tap a story to read it. Use the two A buttons to change the text size.",
        "Tap the moon for dark mode, or open the menu and choose Theme to pick a look: RL Notes or Bugle.",
      ] },
      case: {
        need: "An app with filters, search, two looks and a text-size control is easy to half-miss if nobody explains it. A first-time visitor needs to know where to start.",
        wrote: ["A six-step quick start", "A plain-language list of what it does", "A user guide with annotated screenshots"],
        shows: "Putting steps in the order a person actually does them, and checking each one against the real app.",
      },
      repo: "https://github.com/AppleJuice67/blog_app",
    },
    {
      id: "cherry",
      name: "Cherry Water Management System",
      kind: "Point of sale and bookkeeping app",
      summary: "A point-of-sale and bookkeeping app for a small water refilling station. It is built for a tablet at the counter, also works on a desktop computer or phone, and runs fully offline. The data is stored on the device, and the app installs like a normal app.",
      stack: [],
      live: "https://cherry-water-management-system.vercel.app/#/dashboard",
      image: "assets/shot-cherry.jpg",
      imageAlt: "The Cherry Water dashboard with sample data: \u20B1570 in sales from 5 orders, \u20B1350 in expenses, \u20B1220 left after expenses, and a sales chart.",
      imageCaption: "The live app with sample data: five orders and one expense that I entered for this screenshot.",
      features: [
        { title: "Selling", items: [
          "New Order: big touch-friendly product tiles with quantity steppers, recent-customer buttons and search, cash shortcuts, and automatic change.",
          "Delivery pricing: \u20B130 for pickup, \u20B135 for delivery (\u20B130 plus \u20B15 per gallon).",
          "Pay later: save an order as unpaid and mark it paid when the customer pays.",
        ] },
        { title: "Bookkeeping", items: [
          "Dashboard: sales, orders, expenses, unpaid orders, and a \u201Ckept after expenses\u201D ring for today, the last 7 days, all time, or any date.",
          "Sales History: searchable transactions with totals, void, delete, and mark as paid.",
          "Inventory: stock counts per item and category. Selling a container lowers its stock.",
          "Expenses: daily purchases, categories, and a water vs electricity bill comparison.",
        ] },
        { title: "Safety and experience", items: [
          "Backup and data: download, share or import a backup file, load sample data, or erase everything.",
          "Backup reminder: after closing time (5:30 PM) the app reminds you to back up if anything changed.",
          "Dark mode with a water-wave transition, a loading screen, and confirmation dialogs for risky actions.",
          "Installable and offline: works with no internet after the first visit.",
        ] },
      ],
      guide: { title: "Quick start", steps: [
        "Open the app on a tablet, computer or phone. After the first visit it also works without internet.",
        "Tap New Order, then tap product tiles to add items. Use the steppers to set quantities.",
        "Choose pickup or delivery so the right price applies.",
        "Enter the cash received and the app works out the change. If the customer will pay later, save the order as unpaid.",
        "Open the Dashboard to see sales, expenses and what you kept after expenses. After closing time, back up your data.",
      ] },
      case: {
        need: "A refilling-station counter is busy. Orders, prices, change, unpaid orders and the day\u2019s totals all need to be clear at a glance, for someone who is not technical.",
        wrote: ["A five-step quick start", "Features grouped as Selling, Bookkeeping and Safety", "A user guide with four annotated screenshots"],
        shows: "Explaining a tool in the order a shift runs: sell, record, close, back up.",
      },
      repo: null, // https://github.com/AppleJuice67/Cherry-Water-Management-System returned "not found" on 2026-12-19. Put the correct link here to show a View source button.
    },
    {
      id: "portfolio",
      name: "This portfolio",
      kind: "Personal website",
      summary: "The site you are on. It is plain HTML, CSS and JavaScript, with all of its content in one data file, so I can update it as my career grows without redesigning it.",
      stack: ["HTML", "CSS", "JavaScript"],
      live: null,
      repo: null,
    },
  ],

  journey: [
    {
      id: "tup",
      kind: "education",
      status: "done",
      when: "Class of 2025",
      title: "Computer Engineering",
      org: "Technological University of the Philippines, Manila",
      body: "Programming, computer systems, hardware, microprocessors and embedded systems.",
    },
    {
      id: "helpdesk",
      kind: "internship",
      status: "done",
      when: "Internship",
      title: "IT Helpdesk Intern",
      org: "",
      body: "First exposure to professional IT support: troubleshooting, computer systems, and helping people with technical problems.",
    },
    {
      id: "adi",
      kind: "work",
      status: "done",
      when: "2025 to 2026",
      title: "Equipment Maintenance Technician",
      org: "Analog Devices",
      body: "My first job after graduating, working with equipment in an industrial setting. I prepared technical reports, documented and fixed equipment issues, and trained interns on processes. It showed me how much a team depends on clear records and procedures.",
      result: "", // Add one TRUE result in a sentence, for example what a report or procedure of yours changed. Leave it empty to hide this line.
    },
    {
      id: "dev",
      kind: "self-study",
      status: "done",
      when: "Self-study",
      title: "Building software projects",
      org: "Self-directed",
      body: "I built my own apps, including RL Notes and Cherry Water. It taught me how software products are made, which helps me write about them.",
    },
    {
      id: "writing",
      kind: "work",
      status: "current",
      when: "Now",
      title: "Moving into technical writing",
      org: "",
      body: "Technical writing is my current direction: documentation, technical communication and clear procedures.", // add real responsibilities and work here as you build them
    },
  ],
};
