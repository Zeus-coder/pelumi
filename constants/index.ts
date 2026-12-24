import {
  heza,
  dcl,
  employeeer,
  azibaweb,
  azibamobile,
  jobview,
  ramapp,
  rangeslider,
  ridermobile,
  valuapp,
  zana,
} from "../assets";

export const navLinks = [
  { id: "about",   title: "About"   },
  { id: "work",    title: "Work"    },
  { id: "contact", title: "Contact" },
];

const experiences = [
  {
    title:        "Full-Stack Developer (Contract)",
    company_name: "Zana",
    date:         "May 2026 – Present",
    points: [
      "Built the Next.js storefront, seller dashboard and admin console for an Africa-focused digital products marketplace.",
      "Rebuilt the backend from Node.js to Go with Postgres and Redis, covering orders, seller payouts and refunds.",
      "Built an MCP server that lets sellers connect their AI assistants to their store.",
    ],
  },
  {
    title:        "Frontend Developer (Contract)",
    company_name: "Employeeer",
    date:         "May 2025 – Present",
    points: [
      "Built most of the Next.js and TypeScript frontend for an HR and business management platform.",
      "Built the calendar with public booking pages, and the settings for connecting an AI assistant.",
      "Built the marketing site with another developer, and an internal admin console for managing companies and plans.",
    ],
  },
  {
    title:        "React Native Developer (Contract)",
    company_name: "Use Timon",
    date:         "Sep 2024 – Present",
    points: [
      "Implemented pixel-perfect UI/UX designs, translating wireframes and mockups into high-quality mobile applications.",
      "Integrated a data pipeline for analytics and event tracking, enabling enhanced data collection for user interactions, retention analysis, and app performance metrics.",
      "Optimised app flow and onboarding features, increasing customer satisfaction and app retention by 70%.",
      "Handled debugging, troubleshooting, and rolling out updates based on client feedback.",
      "Provided architecture and technical oversight for the referral and reward program, a C#/.NET 8 service covering referral codes, milestones, leaderboards and wallet rewards.",
      "Helped shape its design: separate read and write flows (CQRS with MediatR), Hangfire background jobs, and an outbox pattern for sending wallet rewards.",
      "Built the referral, leaderboard and reward cash-out screens in the React Native app.",
      "Integrated Whop top-ups with Apple Pay, confirming each payment with the backend.",
    ],
  },
  {
    title:        "React Native Developer (Contract)",
    company_name: "Shipbubble Inc.",
    date:         "Jun 2023 – Present",
    points: [
      "Translated UI designs into responsive, high-quality React Native code ensuring seamless user experiences across devices.",
      "Collaborated with product and business teams to integrate features for financial regulation compliance (e.g. KYC).",
      "Implemented secure authentication systems including multi-factor authentication (MFA) and encryption standards.",
      "Enhanced user experience with five major feature updates, reducing user-reported bugs by 45%.",
      "Upgraded the mobile app to Expo SDK 57 and React Native 0.86.",
      "Built the warehouse orders pages for the web and admin dashboards in Next.js.",
    ],
  },
  {
    title:        "React Native Developer",
    company_name: "Healthzoneafrica",
    date:         "Apr 2022 – May 2024",
    points: [
      "Developed and maintained the mobile application with features including push notifications and location tracking.",
      "Ensured implementation of compliance standards and regulatory requirements in fintech solutions.",
      "Implemented reusable React Native components resulting in a 20% improvement in code maintainability.",
    ],
  },
  {
    title:        "React Native Developer",
    company_name: "Finesse Codes",
    date:         "Dec 2020 – May 2021",
    points: [
      "Started the development of the Zabira mobile app.",
      "Integrated third-party packages required for the application.",
      "Optimised the application for maximum speed and reduction in app size.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I've never met a mobile developer who truly cares about their clients' success and the product like Pelumi does.",
    name:        "Efosa",
    designation: "CEO",
    company:     "Healthzoneafrica",
  },
  {
    testimonial:
      "After Pelumi optimised our website, our traffic increased by 50%. We can't thank him enough!",
    name:        "Gbenga Ojo",
    designation: "Product Manager",
    company:     "DotCircle Labs",
  },
];

const projects = [
  {
    name:        "HeZa — Health Zone Africa",
    description: "Healthcare mobile platform connecting patients to qualified Healthcare Professionals, built with React Native CLI.",
    tags: [
      { name: "react native",  color: "blue-text-gradient"  },
      { name: "async storage", color: "green-text-gradient" },
      { name: "node",          color: "pink-text-gradient"  },
    ],
    image:            heza,
  },
  {
    name:        "Dotcircle Labs",
    description: "Software development company website — a team of developers, designers, and product managers building high-quality software products.",
    tags: [
      { name: "nextjs",        color: "blue-text-gradient"  },
      { name: "framer motion", color: "green-text-gradient" },
      { name: "tailwind",      color: "pink-text-gradient"  },
    ],
    image:            dcl,
    source_code_link: "https://dotcirclelabs.com/",
  },
  {
    name:        "Aziba",
    description: "Fashion e-commerce marketplace curating intentional, design-focused brands for a mobile-first shopping experience.",
    tags: [
      { name: "nextjs",   color: "blue-text-gradient"  },
      { name: "tailwind", color: "green-text-gradient" },
    ],
    image:            azibaweb,
    source_code_link: "https://www.aziba.co/",
  },
  {
    name:        "Aziba Mobile",
    description: "React Native companion app for Aziba's fashion marketplace, with Stripe and Paystack checkout and Google/Apple sign-in.",
    tags: [
      { name: "react native",  color: "blue-text-gradient"  },
      { name: "expo",          color: "green-text-gradient" },
      { name: "redux toolkit", color: "pink-text-gradient"  },
    ],
    image:            azibamobile,
    source_code_link: "https://play.google.com/store/apps/details?id=com.aziba.aziba&hl=en",
  },
  {
    name:        "JobView",
    description: "Personal job-search aggregator that scrapes listings from multiple sources, tracks application status, and auto-generates a tailored CV per job.",
    tags: [
      { name: "react",    color: "blue-text-gradient"  },
      { name: "nestjs",   color: "green-text-gradient" },
      { name: "firebase", color: "pink-text-gradient"  },
    ],
    image:            jobview,
    source_code_link: "https://usejobview.netlify.app/",
  },
  {
    name:        "RAM",
    description: "End-to-end encrypted, memory-native live streaming platform — content streams in, plays, and vanishes with zero disk writes.",
    tags: [
      { name: "react",   color: "blue-text-gradient"  },
      { name: "express", color: "green-text-gradient" },
      { name: "firebase", color: "pink-text-gradient" },
    ],
    image:            ramapp,
    source_code_link: "https://ram-app.netlify.app/",
  },
  {
    name:        "react-native-range-slider-expo",
    description: "Open-source, customizable range slider component for React Native and Expo apps, published to npm.",
    tags: [
      { name: "react native", color: "blue-text-gradient"  },
      { name: "npm",          color: "green-text-gradient" },
      { name: "open source",  color: "pink-text-gradient"  },
    ],
    image:            rangeslider,
    source_code_link: "https://www.npmjs.com/package/@pelumi_coder/react-native-range-slider-expo",
  },
  {
    name:        "Shipbubble Fleet",
    description: "Rider/fleet mobile app for Shipbubble's logistics platform, handling order pickup, delivery, and live location tracking.",
    tags: [
      { name: "react native",  color: "blue-text-gradient"  },
      { name: "expo",          color: "green-text-gradient" },
      { name: "redux toolkit", color: "pink-text-gradient"  },
    ],
    image:            ridermobile,
    source_code_link: "https://play.google.com/store/apps/details?id=com.shipbubble.rider&hl=en",
  },
  {
    name:        "Valu",
    description: "Mobile app (beta) that scans a barcode or photo to instantly compare prices across retailers and alerts you when prices drop.",
    tags: [
      { name: "react native", color: "blue-text-gradient"  },
      { name: "expo",         color: "green-text-gradient" },
      { name: "firebase",     color: "pink-text-gradient"  },
    ],
    image:            valuapp,
    source_code_link: "https://valu-app.netlify.app/",
  },
  {
    name:        "Zana",
    description: "Africa-focused marketplace for digital products: prompt packs, ebooks and datasets. Built the Next.js storefront and a Go API with Postgres and Redis, covering orders, seller payouts, refunds and an MCP server for sellers' AI assistants.",
    tags: [
      { name: "go",       color: "blue-text-gradient"  },
      { name: "nextjs",   color: "green-text-gradient" },
      { name: "postgres", color: "pink-text-gradient"  },
    ],
    image:            zana,
    source_code_link: "https://usezana.app/",
  },
  {
    name:        "Employeeer",
    description: "HR and business management platform that brings people, finances, projects and recruitment into one place. Built the Next.js frontend.",
    tags: [
      { name: "nextjs",     color: "blue-text-gradient"  },
      { name: "typescript", color: "green-text-gradient" },
    ],
    image:            employeeer,
    source_code_link: "https://employeeer.com/",
  },
];

export { experiences, testimonials, projects };
