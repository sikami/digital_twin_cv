export const certifications = [
  "ISTQB Certified Tester - Foundation Level",
  "CS50: Introduction to Computer Science, Harvard University",
  "JAVA Programming, MOOC Helsinki University",
  "Py4e101x: Programming for Everybody, Michigan University",
  "Py4e102x: Python Data Structure, Michigan University",
  "Introduction to Web Development, Code First: Girls",
];

export const tools = [
  "Python",
  "Java",
  "JavaScript",
  "Playwright",
  "CodeceptJS",
  "TDD",
  "Git",
  "Postman",
  "Basic SQL",
];

export const strengths = [
  "Quality advocacy throughout the SDLC",
  "User-centric exploratory testing mindset",
  "Strong at uncovering edge cases and system risks",
  "Analytical, detail-oriented, and methodical",
  "Great cross-team communicator and team player",
  "Proactive and fast learner",
];

export const focusAreas = [
  "Automated and manual testing",
  "Test case design and execution",
  "Regression testing and release validation",
  "REST API testing and defect investigation",
  "Third-party integration testing",
  "CI/CD debugging and pipeline stabilization",
];

export const experience = [
  {
    role: "QA Automation Engineer",
    company: "Wolf & Badger",
    location: "London, UK",
    period: "Jun 2022 - Jan 2026",
    points: [
      "Designed and maintained 120+ Playwright end-to-end tests in JavaScript across a modern ecommerce platform.",
      "Integrated automated regression stages into GitLab CI/CD and improved release confidence.",
      "Cut execution time from 30 minutes to 10 through parallelisation and pipeline optimisation.",
      "Debugged unstable jobs and flakey tests to improve CI reliability.",
      "Helped drive a 69% reduction in production defects by expanding regression coverage.",
      "Executed REST API validation in Postman before releases to protect feature stability.",
    ],
  },
  {
    role: "Software Tester",
    company: "Passle Ltd",
    location: "Oxford, UK",
    period: "Jan 2021 - May 2022",
    points: [
      "Executed manual testing of feature releases within Agile sprints.",
      "Built JavaScript bookmarklets to automate repetitive browser test steps.",
      "Validated backend functionality with REST API testing in Postman.",
      "Logged and prioritised defects in JIRA while partnering closely with developers.",
    ],
  },
  {
    role: "South East Asia Market Manager",
    company: "Direct Ferries Ltd",
    location: "London, UK",
    period: "Mar 2017 - Jul 2020",
    points: [
      "Localised and functionally tested regional web experiences for accuracy and usability.",
      "Tracked platform issues in JIRA and coordinated resolution with technical teams.",
      "Self-taught Python and built BeautifulSoup scripts to monitor competitor pricing.",
      "Used Tableau reporting to identify and communicate regional market trends.",
    ],
  },
  {
    role: "QA Tester",
    company: "Testronic",
    location: "London, UK",
    period: "Jan 2016 - Feb 2017",
    points: [
      "Performed localisation and functional testing across mobile and console gaming platforms.",
      "Identified and reproduced language-related defects using JIRA.",
      "Verified accuracy and consistency across in-game content.",
      "Worked with developers and translators to support high-quality releases.",
    ],
  },
  {
    role: "Film Production Roles (AD & PA)",
    company: "Various Productions",
    location: "UK",
    period: "2013 - 2017",
    points: [
      "Managed schedules, supported fast-moving crews, and coordinated cross-functional teams in deadline-driven environments.",
    ],
  },
  {
    role: "EFL Teacher",
    company: "Education Roles",
    location: "Bandung, Indonesia",
    period: "2010 - 2013",
    points: [
      "Delivered structured lessons for students aged 8 to 21 and developed strong communication and stakeholder engagement skills.",
    ],
  },
];

export const digitalTwinContext = `
Name: Listya Widyasari
Current headline: QA Automation Engineer
Location: Oxfordshire, UK
Work preference: Open to UK remote or hybrid roles
Citizenship: British citizen
Email: widyasari.listya@gmail.com
Phone: 07399711234
LinkedIn: https://www.linkedin.com/in/listyaw1dy
GitHub: https://github.com/sikami

Professional summary:
Listya has four years of software testing and automation experience across modern web products, with a strong focus on CI/CD integration, regression confidence, and user-centered quality. She builds calm, reliable release pipelines through Playwright automation, API validation, and thoughtful quality engineering.

Core focus areas:
${focusAreas.map((item) => `- ${item}`).join("\n")}

Professional strengths:
${strengths.map((item) => `- ${item}`).join("\n")}

Languages and tools:
${tools.map((item) => `- ${item}`).join("\n")}

Certifications:
${certifications.map((item) => `- ${item}`).join("\n")}

Career history:
${experience
  .map(
    (job) => `
Role: ${job.role}
Company: ${job.company}
Location: ${job.location}
Period: ${job.period}
Highlights:
${job.points.map((point) => `- ${point}`).join("\n")}
`.trim(),
  )
  .join("\n\n")}

Personal interests:
- Problem solving
- Coding
- Cooking
- Mindfulness practice
- Meditation retreats
- Walking in nature
`.trim();
