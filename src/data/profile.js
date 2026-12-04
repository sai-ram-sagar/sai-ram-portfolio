/**
 * Single source of truth for identity + contact content.
 * Every fact comes from the resume (Sai_Ram_Sagar_Resume_2026) or from the
 * existing portfolio links - the About copy rephrases it in plain language,
 * but nothing here is invented.
 */

export const profile = {
  firstName: "Sai Ram",
  fullName: "Sai Ram",
  role: "Software Developer",
  /* shown after the role in the hero only */
  roleTag: "Full Stack",
  specialism: "Real-Time & Geospatial Web Applications",
  stackLine: "React.js / Node.js",
  location: "Hyderabad, India",
  email: "sairam.webdev@gmail.com",

  /*
   * The hero intro is about the person, not the projects: it says how I work and what I bring
   * to a team. Project detail lives in About and Projects, so it is deliberately not repeated here.
   */
  /* one honest line on what is on the desk right now (the DFR project is marked In progress in work.js) */
  currently: "Building the Drone as First Responder mission planner",

  lead:
    "I'm a developer who stays calm when the pressure is on and curious when the problem is hard. I believe good software starts with understanding people, and I'm ready to bring that mindset to a team that wants to grow.",

  /*
   * About: who I am and how I work, in plain words with the technical detail
   * kept in. Written so a recruiter and an engineer both get something from it.
   */
  summary:
    "I'm a software developer building real-time web apps for Telangana Police: dispatcher screens for emergency calls, live vehicle maps, and a system that turns phone calls into text as the caller speaks.",
  summaryDetail:
    "I work mostly in React.js, with Node.js and Express on the backend and Leaflet for maps.",

  /* every project from the resume, in plain language */
  workedOn: [
    {
      name: "Emergency dispatch screens",
      detail:
        "React.js interfaces for SOS alerts, emergency calls and live incident data, used by up to 50 operators at once across 700+ police stations.",
    },
    {
      name: "Real-time Speech-to-Text",
      detail:
        "A Node.js pipeline that detects speech in live call audio and puts the transcript on the operator's screen in under a second.",
    },
    {
      name: "Live vehicle tracking & geofencing",
      detail:
        "Leaflet maps showing police vehicles and station boundaries, keeping 100-200 active complaints on screen without slowing down.",
    },
    {
      name: "Drone as First Responder",
      status: "In progress",
      detail:
        "A mission planner where operators plot drone routes through waypoints and save missions to reuse.",
    },
    {
      name: "Shared component library",
      detail:
        "Data tables, modals, popups and state patterns reused across 50+ modules, so every screen looks and behaves the same.",
    },
  ],

  focus: ["React.js", "Node.js", "Express.js", "Real-Time Systems", "WebSocket", "Pusher", "Leaflet", "Speech-to-Text"],
};

export const disciplines = [
  {
    icon: "MonitorSmartphone",
    title: "Real-time frontend",
    description:
      "React.js screens that update live over WebSocket and Pusher, with no refresh needed.",
  },
  {
    icon: "Map",
    title: "Maps & geospatial",
    description:
      "Leaflet maps for vehicle tracking, station boundaries and drone routes.",
  },
  {
    icon: "AudioLines",
    title: "Streaming backend",
    description:
      "Node.js and Express services, including a pipeline that turns live phone audio into text in under a second.",
  },
];

export const socials = [
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "in/sairamsagar",
    href: "https://www.linkedin.com/in/sairamsagar",
  },
  {
    id: "github",
    label: "GitHub",
    handle: "sai-ram-sagar",
    href: "https://www.github.com/sai-ram-sagar",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "sairamsagar_",
    href: "https://www.instagram.com/sairamsagar_",
  },
];

/* Web3Forms endpoint already wired into the existing contact form. */
export const contactForm = {
  action: "https://api.web3forms.com/submit",
  accessKey: "b047a379-283d-4af4-92f4-bc0c5e52a3b0",
};
