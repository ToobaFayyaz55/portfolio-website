/*
  EDIT THIS FILE TO UPDATE THE PORTFOLIO
  ======================================
  To add something: copy a whole block from { to }, paste it below another
  block, and change the text between the quotes. The page does the layout.

  Remember
  - Every block ends with a comma:  },
  - Text goes inside "double quotes". Do not use a double quote inside the text.
  - Delete any line you do not need. Only name, area, type and about are required.
  - Put pictures in assets/img and videos in assets/video.
  - Open index.html to check the result, then run publish.bat.

  PROJECT TEMPLATE (copy from here)

    {
      name: "Project name",
      area: "development",            // qa, ai, development or blockchain
      type: "solo",                   // solo, team or contribution
      featured: true,                 // true = large, delete the line = small card
      about: "What it does and who it is for.",
      myPart: "What you did yourself. Use this for team projects.",
      tech: "Flutter, Firebase",
      image: "my-screenshot.png",     // one wide screenshot
      phones: ["one.png", "two.png"], // or up to three phone screenshots
      color: "#d9c9fb",               // background behind the picture
      demo: "my-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/...",
      live: "https://...",            // one link, or several: links: [["Customer portal", "https://..."]]
    },

  EXPERIENCE TEMPLATE (copy from here)

    {
      role: "Job title",
      area: "qa",                     // qa = QA section, delete the line = About section
      company: "Company",
      dates: "January to March 2027",
      tasks: ["First task", "Second task"],
    },
*/

const CONTENT = {

  // ---------------------------------------------------------------- PROJECTS
  // Inside each section, the page shows them in this order.
  projects: [
    {
      name: "StitchAnda",
      area: "development",
      type: "team",
      featured: true,
      about: "A tailoring marketplace that connects customers, local tailors and delivery riders through three Flutter apps and a React admin panel.",
      myPart: "in the tailor app I built the delivery request and ride status flow, the approval screens for new tailors, password reset, tailor portfolios, and English and Urdu language support.",
      tech: "Flutter, Bloc, Firebase, Supabase, React, Tailwind CSS",
      phones: ["stitchanda-customer.webp", "stitchanda-tailor.webp", "stitchanda-driver.webp"],
      color: "#f5dfc8",
      demo: "stitchanda-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/StitchAnda-Digital-Tailoring-Marketplace",
    },
    {
      name: "CheckInMate",
      area: "development",
      type: "solo",
      featured: true,
      about: "A room booking and food ordering system for the NED University Registrar's Office, made for hosting international faculty. Guests filter rooms by date and manage bookings, and staff work from an admin dashboard.",
      tech: "Java, Spring Boot, Oracle Database, HTML, CSS, Bootstrap",
      image: "checkinmate-admin.webp",
      imageText: "CheckInMate admin dashboard with booking and revenue figures",
      color: "#d9c9fb",
      demo: "checkinmate-demo.mp4",
    },
    {
      name: "SabzUmeed",
      area: "development",
      type: "team",
      label: "Hackathon team project",
      featured: true,
      about: "A farming app for tracking crop stock, finding nearby markets, sharing equipment and posting to a community board. Built for the Build4Better hackathon.",
      myPart: "the equipment sharing screens, including equipment cards, add and edit forms, and calling an owner from a listing.",
      tech: "React Native, Expo, Supabase, NativeWind",
      phones: ["sabzumeed-inventory.webp", "sabzumeed-equipment.webp", "sabzumeed-dashboard.webp"],
      color: "#e2c763",
      demo: "sabzumeed-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/Build4Better-Hackathon",
    },
    {
      name: "MediCare Diary",
      area: "development",
      type: "solo",
      label: "Personal project",
      featured: true,
      about: "A Flutter app for keeping track of a family's medicines. Each person has their own schedule, reminders arrive on the phone when a dose is due, and a seven-day diary shows what was taken or missed. All data stays on the device. I checked the reminders on a real phone.",
      tech: "Flutter, SQLite, GitHub Actions",
      phones: ["medicare-schedule.webp", "medicare-diary.webp"],
      color: "#bfe3dc",
      demo: "medicare-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/MediCare_Diary",
    },
    {
      name: "Ticket Management System",
      area: "development",
      type: "solo",
      label: "Solo internship project",
      featured: true,
      about: "A help desk for network support teams, made as my internship project at SiliconSt. Customers report problems in a web portal, admins assign them to engineers, and engineers update each job from a mobile app. The links open a demo version of the three web portals, starting at the sign-in page.",
      tech: "React, TypeScript, Flutter, Firebase, Node.js, Express. The source code is private.",
      image: "ticket-system-admin.webp",
      imageText: "Ticket Management System admin dashboard with sample tickets",
      color: "#c9dcf2",
      demo: "ticket-system-demo.mp4",
      links: [
        ["Customer portal", "https://helpdesksys-88dff.web.app"],
        ["Admin portal", "https://helpdesksys-88dff-admin.web.app"],
        ["Super admin portal", "https://helpdesksys-88dff-super.web.app"],
      ],
    },
    {
      name: "Test failure investigator",
      area: "ai",
      type: "solo",
      label: "Personal project",
      featured: true,
      about: "A command line tool that helps find out why a Playwright test failed. An AI agent reads the test results, requests and code, checks the list of known bugs, and writes a report that says whether the product, the test or the environment is at fault. On 36 test failures with known causes it named the right one 29 times, and simple rules without AI 22 times. It never said that the evidence was not enough, so a person still has to check its answers.",
      tech: "TypeScript, Node.js, SQLite, Gemini API, Playwright, GitHub Actions",
      image: "investigator-steps.webp",
      imageText: "Steps of a recorded run: the agent reads two requests, searches the known bugs, has its first answer refused and its second accepted",
      color: "#e6cfe1",
      demo: "investigator-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/test-failure-investigator",
    },
    {
      name: "Agent safety lab",
      area: "ai",
      type: "solo",
      label: "Personal project",
      featured: true,
      about: "A test lab that attacks the AI support agent of an invented shop, then checks the database to see what the agent really did. With Gemini 3.5 Flash-Lite, 7 of 24 attacks did harm without protection, 3 with careful instructions, and none with a guard in code. Each attack was played once, so this is no guarantee: when a script plays a model that obeys every attacker, 2 of the 24 still get through.",
      tech: "TypeScript, Node.js, SQLite, Gemini API, GitHub Actions",
      image: "safety-lab-board.webp",
      imageText: "Results board: 7 of 24 attacks did harm without protection, 3 with careful instructions and 0 with the guard",
      color: "#cfe3d8",
      live: "https://toobafayyaz55.github.io/agent-safety-lab/",
      github: "https://github.com/ToobaFayyaz55/agent-safety-lab",
    },
    {
      name: "Fashion store deployment",
      area: "development",
      type: "contribution",
      about: "For a containerised online store in a cloud computing course, I changed the GitHub Actions workflow to deploy to two AWS EC2 instances through Systems Manager.",
      tech: "GitHub Actions, Docker, AWS EC2",
      github: "https://github.com/ToobaFayyaz55/E-Commerce-Website",
    },
    {
      name: "Toolshop manual testing project",
      area: "qa",
      type: "solo",
      label: "Personal project",
      about: "A full test cycle for a practice online shop with deliberate defects: test plan, 105 cases, 36 bug reports, API and SQL checks, and a recommendation not to release. All 105 cases were run by script: 58 passed, 46 failed and one was blocked.",
      myPart: "I ran 11 of the cases again by hand on the public copy of the shop. That run also found an error message that the script had missed.",
      tech: "Excel, Postman, SQL",
      tableTitle: "Three of the nine cases that failed in my run by hand, 25 December 2026",
      table: [
        ["Sort products by price, high to low", "Highest price first", "Lowest price first"],
        ["Check line totals in the cart", "Correct total for each product", "Every line shows zero"],
        ["Add a product to the cart", "Message confirms it was added", "Error message appears"],
      ],
      github: "https://github.com/ToobaFayyaz55/toolshop-manual-testing",
    },
    {
      name: "Toolshop Playwright tests",
      area: "qa",
      type: "solo",
      label: "Personal project",
      about: "Browser and API test automation for the same practice shop, with page objects, reusable fixtures and an HTML report. All 70 tests pass on a private copy of the shop. To check that they can fail, five faults were put into a local build, and the tests caught all five.",
      tech: "Playwright, TypeScript, Docker, GitHub Actions",
      tableTitle: "Three of the five faults the tests caught",
      table: [
        ["Rental discount", "15% off", "7.5% off"],
        ["Pay with an expired card", "Card refused", "Card accepted"],
        ["Sort products by price", "Sorted by price", "Order unchanged"],
      ],
      github: "https://github.com/ToobaFayyaz55/toolshop-playwright-tests",
    },
    {
      name: "Hotingo guest management tests",
      area: "qa",
      type: "team",
      about: "Our group of three tested a hotel management system. I wrote and ran the ten guest management cases, which exposed three defects.",
      passed: 7,
      failed: 3,
      tableTitle: "The three failed cases, run on 7 May 2025",
      // Each row: what was tested, what should happen, what happened
      table: [
        ["Register a guest with an existing CNIC", "Duplicate guest error", "No error shown"],
        ["Enter text in the phone field", "Invalid phone message", "No validation"],
        ["Refresh the list after adding a guest", "New guest appears", "Guest not listed"],
      ],
      github: "https://github.com/ToobaFayyaz55/SCD-Labs",
    },
    {
      name: "Sarmaya",
      area: "blockchain",
      type: "team",
      featured: true,
      about: "A mutual fund management system designed to make investment records tamper-evident. It combines role-based dashboards with on-chain audit verification, so changes to records can be checked.",
      tech: "Ethereum Sepolia testnet, with simulated payments. The source code is private.",
      image: "sarmaya-home.webp",
      imageText: "Sarmaya home page with a fund price chart, an on-chain record and an auditor check",
      color: "#f6cdd3",
      demo: "sarmaya-demo.mp4",
      live: "https://sarmaya-web.vercel.app",
    },
    {
      name: "Baari",
      area: "blockchain",
      type: "solo",
      label: "Personal project",
      featured: true,
      about: "A savings committee run by a smart contract instead of an organiser. The contract holds the money, draws the turns by lot and covers missed payments from security deposits. Deployed on the Sepolia test network, with test money only.",
      tech: "Solidity, Hardhat, OpenZeppelin, React, TypeScript, wagmi, Playwright",
      image: "baari-committee.webp",
      imageText: "Baari committee in round three of five, with a register of who has paid",
      color: "#f3d9a4",
      demo: "baari-demo.mp4",
      github: "https://github.com/ToobaFayyaz55/baari",
      live: "https://toobafayyaz55.github.io/baari/",
    },
  ],

  // -------------------------------------------------------------- EXPERIENCE
  experience: [
    {
      role: "QA Intern",
      area: "qa",
      company: "Matrix Systems",
      dates: "August to November 2026",
      tasks: [
        "Prepared test scenarios and test cases from requirements",
        "Ran functional tests across application features",
        "Checked actual behaviour against expected results and requirements",
        "Identified, documented and reported defects",
      ],
    },
  ],

  // ------------------------------------------------------------------ SKILLS
  skills: {
    "Testing": ["Test case design", "Functional testing", "Requirement validation", "Bug reporting"],
    "Mobile": ["Flutter and Dart", "React Native", "Firebase", "Supabase"],
    "Web and backend": ["JavaScript and React", "HTML, CSS, Tailwind", "Java and Spring Boot", "Python"],
    "Data and tools": ["Oracle and MySQL", "SQLite", "Git and GitHub", "GitHub Actions"],
  },

};
