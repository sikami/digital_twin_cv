# Beginner Tutorial: Understanding This Frontend Project Step by Step

This tutorial is written for a complete beginner frontend developer.

The goal is to help you understand this project in a calm, practical way.
By the end, you should know:

- what this project is
- how a Next.js app is structured
- how the page is built
- how the styling works
- how the AI chat feature works
- what you could improve next

## 1. What this project is

This project is a personal portfolio website built with **Next.js**.

Its purpose is to present **Listya Widyasari** as a professional **QA Automation Engineer**.

The website includes:

- a hero section with name, title, contact details, and avatar
- a professional summary
- skills and focus areas
- career experience
- certifications and tools
- personal interests
- an AI-powered "Digital Twin" chat section

This means the site is not only a static portfolio. It also has an interactive feature where a visitor can ask questions about the person’s career.

## 2. What tools this project uses

Open [package.json](/Users/listya/Documents/Belajar/agentic/site/package.json).

This file tells us the project uses:

- `next`
- `react`
- `react-dom`

### What these mean

- **React** helps us build UI with reusable components.
- **Next.js** is a framework built on top of React.
- **react-dom** helps React display content in the browser.

### Scripts you can run

Inside `package.json`, there are scripts:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

### What each script does

- `npm run dev` starts the local development server
- `npm run build` creates a production build
- `npm run start` runs the production version
- `npm run lint` checks code quality rules

If you want to work on the site locally, the most important one is:

```bash
npm run dev
```

Then open `http://localhost:3000`.

## 3. How this project is organized

Here are the main files:

- [AGENT.md](/Users/listya/Documents/Belajar/agentic/site/AGENT.md)
- [app/layout.js](/Users/listya/Documents/Belajar/agentic/site/app/layout.js)
- [app/page.js](/Users/listya/Documents/Belajar/agentic/site/app/page.js)
- [app/globals.css](/Users/listya/Documents/Belajar/agentic/site/app/globals.css)
- [app/careerProfile.js](/Users/listya/Documents/Belajar/agentic/site/app/careerProfile.js)
- [app/components/DigitalTwinChat.js](/Users/listya/Documents/Belajar/agentic/site/app/components/DigitalTwinChat.js)
- [app/api/digital-twin/route.js](/Users/listya/Documents/Belajar/agentic/site/app/api/digital-twin/route.js)

### Why the `app` folder matters

This project uses the **App Router** style from Next.js.

That means:

- `app/page.js` is the homepage
- `app/layout.js` is the shared layout
- `app/api/.../route.js` creates backend API routes

So this one project contains both:

- frontend UI
- backend API logic

That is one reason Next.js is popular.

## 4. Start with the project brief

Open [AGENT.md](/Users/listya/Documents/Belajar/agentic/site/AGENT.md).

It says the project should:

- build a professional self portfolio from a CV
- look professional but edgy
- include all CV sections
- use calm colors
- include a cartoon avatar
- use Next.js

This is helpful because it explains the design direction before we even read the code.

## 5. Understand the root layout

Open [app/layout.js](/Users/listya/Documents/Belajar/agentic/site/app/layout.js).

This file looks like this in simple form:

```js
import "./globals.css";

export const metadata = {
  title: "...",
  description: "...",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

### What this file does

- imports the global CSS file
- sets page metadata like title and description
- wraps every page in the app

### What `children` means

`children` is a React pattern.

It means: "put the current page content here."

So when the homepage loads, Next.js renders `app/page.js` inside this layout.

## 6. Understand the homepage

Open [app/page.js](/Users/listya/Documents/Belajar/agentic/site/app/page.js).

This is the main UI of the portfolio.

It imports:

- `DigitalTwinChat`
- `certifications`
- `experience`
- `focusAreas`
- `strengths`
- `tools`

These come from [app/careerProfile.js](/Users/listya/Documents/Belajar/agentic/site/app/careerProfile.js).

### Big idea

The page is built from **structured data** plus **React JSX markup**.

That is a very common frontend pattern.

Instead of hardcoding everything in one giant file, the project stores career data separately and then displays it on the page.

## 7. Learn the main sections in `page.js`

The homepage has several sections.

### Hero section

This section introduces the person:

- job title
- full name
- short summary
- contact links
- avatar
- location card

This is usually the first thing a recruiter or hiring manager will see.

### Snapshot and focus areas

These sections explain:

- professional approach
- main areas of expertise

The focus areas are displayed by looping through an array:

```js
{focusAreas.map((item) => (
  <li key={item}>{item}</li>
))}
```

### What `.map()` means

This is very important for beginners.

`.map()` takes an array and creates new UI elements from each item.

So if `focusAreas` has 6 strings, React creates 6 list items.

This is cleaner than writing each list item by hand.

### Digital Twin section

This renders the chat component:

```js
<DigitalTwinChat />
```

This is a reusable React component placed into the page.

### Experience section

The experience section loops through job history and shows:

- role
- company
- location
- period
- bullet points

Again, this uses `.map()` to render repeated UI from data.

### Three-column section

This section shows:

- certifications
- tools
- strengths

### Final section

This section includes:

- personal interests
- references

## 8. Understand JSX without fear

If you are new, `page.js` may look strange because it mixes JavaScript and HTML-like code.

This is called **JSX**.

For example:

```js
<section className="section-card">
  <p className="section-label">Certification</p>
</section>
```

### Important beginner rule

In React:

- use `className` instead of `class`
- use `{}` to enter JavaScript inside JSX

Example:

```js
<h1>{userName}</h1>
```

That means "show the value of `userName` here."

## 9. Why `careerProfile.js` is useful

Open [app/careerProfile.js](/Users/listya/Documents/Belajar/agentic/site/app/careerProfile.js).

This file stores portfolio content in arrays and objects.

Examples:

- `certifications`
- `tools`
- `strengths`
- `focusAreas`
- `experience`
- `digitalTwinContext`

### Why this is good

This gives a clear separation:

- `careerProfile.js` stores data
- `page.js` displays data

That makes the code easier to update.

For example, if you want to add a new job, you mostly update the `experience` array instead of searching through the whole page file.

### Example of an object

One job entry looks like this conceptually:

```js
{
  role: "QA Automation Engineer",
  company: "Wolf & Badger",
  location: "London, UK",
  period: "Jun 2022 - Jan 2026",
  points: [
    "...",
    "..."
  ]
}
```

This is a JavaScript object.

An object groups related information together.

## 10. How the styling works

Open [app/globals.css](/Users/listya/Documents/Belajar/agentic/site/app/globals.css).

This file controls the visual design of the whole site.

### CSS variables

At the top, you see:

```css
:root {
  --bg: #f4efe8;
  --accent: #1f4d4a;
  --warm: #b76b57;
}
```

These are **CSS variables**.

They help you reuse colors consistently.

Instead of typing the same color many times, you can do:

```css
color: var(--accent);
```

### Why this is helpful

- easier to keep a consistent design
- easier to update colors later
- cleaner CSS

### Layout styles

The file includes layout rules such as:

- page width
- grid columns
- spacing
- card styles
- border radius
- shadows

For example:

```css
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(300px, 0.75fr);
}
```

This means the hero section uses a **CSS Grid** with two columns.

### Visual design choices

This site uses:

- soft beige backgrounds
- calm green accents
- warm brown highlights
- glass-like cards with blur
- serif typography for a more editorial feel

That matches the brief: professional, calm, and a little more stylish than a plain corporate page.

## 11. How the cartoon avatar is made

There is no image file for the avatar.

Instead, the avatar is built from `div`s in [app/page.js](/Users/listya/Documents/Belajar/agentic/site/app/page.js) and styled in [app/globals.css](/Users/listya/Documents/Belajar/agentic/site/app/globals.css).

Example parts:

- `.hair`
- `.face`
- `.bangs`
- `.eye`
- `.smile`
- `.blazer`
- `.shirt`

### Why this is interesting

This is a creative frontend technique.

It shows that UI can be made not only from images, but also from:

- HTML elements
- CSS shapes
- positioning
- colors

For a beginner, this is a nice reminder that frontend is both code and design.

## 12. Understand the chat component

Open [app/components/DigitalTwinChat.js](/Users/listya/Documents/Belajar/agentic/site/app/components/DigitalTwinChat.js).

This is a **client component**.

At the top you see:

```js
"use client";
```

### Why that matters

In Next.js App Router, files are server components by default.

But this component needs browser features like:

- `useState`
- button clicks
- typing in a textarea
- loading state

So it must be a client component.

### State used in this component

The component uses:

- `messages`
- `input`
- `isLoading`
- `error`

These values change while the user interacts with the chat.

### What `useState` does

`useState` lets React remember changing values inside a component.

Example:

```js
const [input, setInput] = useState("");
```

This means:

- `input` is the current value
- `setInput` updates it

### User flow in simple words

1. The user types a question.
2. The form submits.
3. `submitQuestion()` runs.
4. The app sends the message to `/api/digital-twin`.
5. The API returns a reply.
6. The reply is added to the message list.
7. The UI updates automatically.

That automatic UI update is one of the best parts of React.

## 13. Understand `fetch()` in the chat

Inside the component, this code sends a request:

```js
const response = await fetch("/api/digital-twin", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    messages: nextMessages,
  }),
});
```

### What this does

- sends a `POST` request
- sends JSON data
- calls the local API route

This is how the frontend talks to the backend part of the app.

## 14. Understand the API route

Open [app/api/digital-twin/route.js](/Users/listya/Documents/Belajar/agentic/site/app/api/digital-twin/route.js).

This is the backend logic for the chat.

### What it does step by step

1. Reads the API key from `process.env.OPENROUTER_API_KEY`
2. Reads the incoming request body
3. Checks that messages were sent
4. Filters invalid messages
5. Sends a request to OpenRouter
6. Includes a system prompt using `digitalTwinContext`
7. Returns the AI response as JSON

### Why the API key is checked

This line matters:

```js
const apiKey = process.env.OPENROUTER_API_KEY;
```

API keys are secret.

They should stay on the server, not in frontend code.

That is why the browser talks to `/api/digital-twin`, and the API route talks to OpenRouter.

This is an important beginner lesson:

- frontend code runs in the browser
- backend code can safely use secrets

## 15. What `digitalTwinContext` is doing

In [app/careerProfile.js](/Users/listya/Documents/Belajar/agentic/site/app/careerProfile.js), there is a long text block called `digitalTwinContext`.

This builds a structured profile for the AI model.

It includes:

- name
- headline
- location
- work preference
- contact links
- strengths
- tools
- certifications
- experience
- interests

### Why this is smart

Instead of letting the model guess, the app gives the model a clear source of truth.

That reduces hallucination and keeps answers focused on the portfolio content.

## 16. A beginner mental model for this whole app

If everything feels like a lot, use this simple mental model:

### `careerProfile.js`

This is the content box.

### `page.js`

This is the page builder.

### `globals.css`

This is the visual designer.

### `DigitalTwinChat.js`

This is the interactive chat box in the browser.

### `route.js`

This is the backend helper that talks to the AI service.

## 17. How to make a small change safely

If you are a beginner, start with content changes first.

### Example 1: change the headline

Open [app/page.js](/Users/listya/Documents/Belajar/agentic/site/app/page.js) and find:

```js
<p className="eyebrow">QA Automation Engineer</p>
```

You can change that text.

### Example 2: add a new tool

Open [app/careerProfile.js](/Users/listya/Documents/Belajar/agentic/site/app/careerProfile.js) and add a new item to the `tools` array:

```js
"Cypress",
```

Then the UI updates automatically where that array is used.

### Example 3: change colors

Open [app/globals.css](/Users/listya/Documents/Belajar/agentic/site/app/globals.css) and edit a variable:

```css
--accent: #1f4d4a;
```

Try a different color and refresh the page.

## 18. How to think like a frontend developer here

When reading frontend code, ask these questions:

### Structure

What content appears on the page?

### Data

Where does that content come from?

### Style

How does it look the way it does?

### Interaction

What changes when the user clicks, types, or submits?

### Data flow

What talks to what?

In this project:

- data comes from `careerProfile.js`
- the page structure comes from `page.js`
- visual design comes from `globals.css`
- interaction comes from `DigitalTwinChat.js`
- server communication happens in `route.js`

## 19. What a complete beginner should practice next

To grow from this project, practice these in order:

1. Edit text content without breaking JSX.
2. Add one new item to an array and see it render.
3. Change colors in CSS variables.
4. Add a new section to `page.js`.
5. Read the chat component and trace the submit flow.
6. Learn how `useState` works with forms.
7. Learn the difference between client and server components.

That order gives you a gentle path from easy changes to more advanced React and Next.js ideas.

## 20. Self-review: 5 ways this code could be improved

Here are five improvement ideas based on a self-review of the current codebase.

### 1. Add responsive rules for smaller screens

The layout uses grids heavily, but the CSS shown here does not yet clearly include mobile breakpoints for all major sections.

Improvement:

- add media queries for tablet and phone layouts
- stack columns earlier on smaller screens
- test the hero, timeline, and three-column sections on mobile

### 2. Move repeated section patterns into reusable components

The homepage is readable, but `app/page.js` is becoming large.

Improvement:

- create components like `SectionCard`, `ExperienceTimeline`, or `ContactGrid`
- make the homepage easier to scan and maintain

### 3. Improve accessibility further

The project already includes some good structure, but accessibility can go further.

Improvement:

- check heading order carefully
- verify color contrast
- add stronger focus styles for keyboard users
- test the chat UI with screen readers

### 4. Add loading, error, and empty-state polish to the chat experience

The chat already handles errors and loading, which is good, but the user experience could be more refined.

Improvement:

- show clearer error guidance when the API key is missing
- preserve scroll position or auto-scroll to the newest message
- add retry behavior for failed requests

### 5. Separate content from prompt formatting more cleanly

`digitalTwinContext` is useful, but it mixes content storage with prompt construction.

Improvement:

- keep raw profile data in a more structured format
- build the AI prompt in a dedicated helper
- make it easier to reuse the same content in UI and AI features

## 21. Final takeaway

This project is a strong beginner example because it shows several important frontend ideas in one place:

- page layout
- reusable data
- CSS styling
- React rendering
- user interaction
- API communication

If you study it one file at a time, it becomes much less intimidating.

You do not need to understand every line immediately.

A good beginner approach is:

1. read the file
2. change one small thing
3. refresh the page
4. observe what changed
5. repeat

That is one of the fastest ways to become comfortable with frontend development.
