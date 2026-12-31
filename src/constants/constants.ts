import { ArtGroup, Employer, Profile, Project, SkillGroup } from "../types";

export const profile: Profile = {
  name: "Janani Gopal",
  role: "Senior Full Stack Developer",
  headline: "I paint night skies and build web apps.",
  tagline:
    "Senior Full Stack Developer at Bititude Technologies, working with React and Next.js on the front and NestJS, REST and GraphQL behind it.",
  // The two halves of About me
  day: {
    title: "I take products from the database to the screen.",
    text: "I've been a full stack developer for 5+ years, and I care about performance, accessibility and clean data models.",
  },
  night: {
    title: "Away from the keyboard, I cook, draw and make things by hand.",
    text: "I live in Karur, Tamil Nadu, and speak English, Tamil and some German (A2).",
    facts: [
      "B.E. in Computer Science, Muthayammal Engineering College (Anna University)",
      "React Native - The Practical Guide, Udemy, 2022",
      "Python For Everybody, Coursera, 2020",
    ],
  },
  email: "jananigopalsanthi@gmail.com",
  // Link to a public resume PDF. The Resume button stays hidden while this is empty.
  resume: "",
  socials: {
    github: "https://github.com/Janani811",
    linkedin: "https://www.linkedin.com/in/janani-it/",
    twitter: "https://twitter.com/Janani_811",
  },
};

// In the order they hang on the page; the arrangement is LAYOUT in components/Work.tsx
export const projects: Project[] = [
  {
    title: "CookRoots",
    description:
      "A voice-first, multilingual recipe platform for web and mobile. Type or speak a recipe the way you'd tell a friend, and Gemini turns it into clear ingredients and steps. Then cook hands-free while each step is read aloud. Includes recipe translation, comments, ratings and grocery lists, with a Next.js web app and an Expo mobile app sharing one NestJS API.",
    cover: { src: "/projectImage/covers/cookroots.webp", width: 1131, height: 1362 },
    tags: ["Next.js", "Expo", "React Native", "NestJS", "TypeScript", "PostgreSQL", "Drizzle ORM", "Gemini", "Turborepo"],
    source: "https://github.com/Janani811/cookroots",
    live: "https://cookroots.vercel.app",
    id: 1,
  },
  {
    title: "Snapupstore",
    description:
      "An e-commerce platform in two parts: a storefront where customers browse, fill a cart and check out with Stripe, and an admin dashboard where sellers manage stores, products and orders. The dashboard also provides the API that the storefront reads from.",
    cover: { src: "/projectImage/covers/snapupstore.webp", width: 1620, height: 944 },
    tags: ["Next.js", "TypeScript", "Prisma", "MySQL", "Stripe", "Clerk", "Tailwind CSS"],
    source: "https://github.com/Janani811/snapupstore",
    adminSource: "https://github.com/Janani811/snapupstore-admin",
    live: "https://snapupstore.vercel.app",
    id: 2,
  },
  {
    title: "Restaurant Table Booking",
    description:
      "A web app for restaurants and their guests. Guests browse restaurants, book a table for the number of seats they need and see current offers. Restaurants manage their tables, accept bookings and post offers.",
    cover: { src: "/projectImage/covers/table-booking.webp", width: 1620, height: 813 },
    tags: ["React", "Redux Toolkit", "Node.js", "Express", "MySQL", "Bookshelf.js", "Firebase"],
    source: "https://github.com/Janani811/RestaurantTableBookingApp-React",
    id: 3,
  },
  {
    title: "Expense Tracker",
    description:
      "A mobile app for recording daily spending. Add, edit and delete expenses, and see totals for the last seven days and overall. Data is stored in Firebase.",
    cover: { src: "/projectImage/covers/expense-tracker.webp", width: 1131, height: 1220 },
    tags: ["React Native", "Firebase", "Axios", "Context API"],
    source: "https://github.com/Janani811/ExpenseTrackerApp-ReactNative",
    id: 4,
  },
  {
    title: "Meals App",
    description:
      "A mobile app for browsing meals by cuisine, with ingredients for each one and a favourites list. I built it using both the Context API and Redux Toolkit.",
    cover: { src: "/projectImage/covers/meals-app.webp", width: 1131, height: 1212 },
    tags: ["React Native", "Redux Toolkit", "Context API"],
    source: "https://github.com/Janani811/MealsApp-ReactNative",
    id: 5,
  },
  {
    title: "Mini Game",
    description:
      "A number guessing game for mobile. You pick a number and the phone tries to guess it, using your \"higher\" or \"lower\" hints to close in.",
    cover: { src: "/projectImage/covers/mini-game.webp", width: 1131, height: 1215 },
    tags: ["React Native", "Expo"],
    source: "https://github.com/Janani811/MiniGameApp-ReactNative",
    id: 6,
  },
  {
    title: "Food Order Management",
    description:
      "A web app that lets restaurant customers order and pay from their table, while the chef and owner manage the menu, orders and billing.",
    cover: { src: "/projectImage/covers/food-order.webp", width: 1620, height: 740 },
    tags: ["PHP", "JavaScript", "Bootstrap", "MySQL"],
    source: "https://github.com/Janani811/FoodOrderingApp-PHP",
    id: 7,
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Frontend & Mobile",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Angular",
      "Vue",
      "React Native",
      "Expo",
    ],
  },
  {
    category: "Backend",
    skills: [
      "Node.js",
      "NestJS",
      "Express",
      "GraphQL",
      "Socket.IO",
      "PHP",
    ],
  },
  {
    category: "Databases & Search",
    skills: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Elasticsearch",
      "OpenSearch",
      "Drizzle ORM",
      "Prisma",
    ],
  },
  {
    category: "Tools",
    skills: [
      "GitHub",
      "Docker",
      "Firebase",
      "Figma",
    ],
  },
];

// Newest first. The moon grows with the career: crescent, half, full.
export const employers: Employer[] = [
  {
    company: "Bititude Technologies",
    location: "Calicut, Kerala, India",
    roles: [
      {
        title: "Senior Software Engineer",
        period: "Aug 2024 - Present",
        moon: "full",
        summary:
          "Promoted in August 2024. I build responsive interfaces with React, TypeScript and Tailwind CSS, and the secure REST and GraphQL APIs behind them.",
        results: [
          "Design microservices with NestJS in a modular monorepo",
          "Improve performance, accessibility and UX across products",
          "Review code, monitor performance and keep releases stable",
        ],
      },
      {
        title: "Software Engineer",
        period: "Mar 2021 - Jul 2024, remote",
        moon: "half",
        summary:
          "I delivered web apps with Angular, Redux Toolkit and Next.js, mobile apps with React Native, and the GraphQL and REST APIs they run on.",
        results: [
          "Made database queries 20% more efficient by optimising MySQL schemas",
          "Built real-time features with Socket.IO and payments with the Stripe API",
          "Added Elasticsearch indexing for search, and secured APIs with OAuth and role-based access",
        ],
      },
    ],
  },
  {
    company: "Gnanaguru Technologies",
    location: "Coimbatore, Tamil Nadu, India",
    roles: [
      {
        title: "Junior PHP Developer",
        period: "Dec 2020 - Feb 2021",
        moon: "crescent",
        summary: "My first developer job: employee monitoring features with PHP, JavaScript, Ajax and MySQL.",
        results: [
          "Built modules that track performance and work status",
          "Designed dashboard components for everyday users",
        ],
      },
    ],
  },
];

const art = (name: string, title: string, width: number, height: number) => ({
  src: `/art/${name}.webp`,
  title,
  width,
  height,
});

// One row per medium
export const artGroups: ArtGroup[] = [
  {
    id: "acrylic",
    label: "Acrylic",
    pieces: [
      art("acrylic-night-view", "Night sky over pine trees", 926, 1500),
      art("acrylic-green-view", "Girl on a tree swing", 1040, 1500),
      art("acrylic-sea", "Moon and shooting stars over the sea", 1002, 1500),
      art("acrylic-buddha", "Buddha with a handwritten quote", 1500, 1024),
    ],
  },
  {
    id: "oil-pastels",
    label: "Oil pastels",
    pieces: [
      art("oil-pastels-double-view", "Day and night by the water", 1500, 1023),
      art("oil-pastels-sea", "Tree and fence by the sea", 1500, 1043),
      art("oil-pastels-purple-view", "Birds at purple dusk", 1004, 1500),
      art("oil-pastels-ben-10-child1", "Ben 10", 980, 1500),
      art("oil-pastels-ben-10-child2", "Ben 10, darker shading", 854, 1500),
    ],
  },
  {
    id: "pencil",
    label: "Pencil",
    pieces: [
      art("pencils-princess", "Princess", 1228, 1500),
      art("pencils-elsa", "Elsa and Olaf", 1098, 1500),
      art("pencils-cat", "Cat", 1061, 1464),
      art("pencils-iron-man", "Iron Man", 871, 1500),
      art("pencils-ben-10", "Ben 10 team", 1054, 1500),
    ],
  },
  {
    id: "decorative",
    label: "Decorative",
    pieces: [
      art("decorative-design4", "Colour mandala", 1036, 1500),
      art("decorative-design6", "Layered mandalas", 942, 1500),
      art("decorative-design1", "Colour paisley", 1325, 1500),
      art("decorative-design2", "Pencil floral trail", 885, 1500),
      art("decorative-design3", "Floral vine", 1500, 1450),
      art("decorative-design5", "Floral spray", 1340, 1500),
    ],
  },
  {
    id: "crafts",
    label: "Crafts",
    pieces: [
      art("crafts-wall-hanger", "Hand-painted wall hanger", 923, 1500),
      art("crafts-card", "Handmade card with hearts", 1076, 1500),
    ],
  },
];
