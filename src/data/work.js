/**
 * Key professional projects - taken from the KEY PROJECTS block of the resume.
 * These are internal platform projects with no public demo and no screenshot,
 * so they are presented as detail cards rather than as previews.
 */
export const work = [
  {
    id: "dfr",
    short: "DFR",
    title: "Drone as First Responder",
    status: "In progress",
    summary:
      "A mission-planning system that lets operators create, configure and reuse predefined drone flight missions.",
    highlights: [
      "Built the Flight Hub: ordered routes through any number of waypoints (limited only by battery), with add, edit, delete, reposition and live path drawing.",
      "Helping shape mission planning, drone assignment, dispatch integration and map visualisation.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "REST APIs", "Leaflet", "Geospatial Data"],
    icon: "Navigation",
    scene: "dfr",
    caseStudy: {
      context:
        "Operators needed a repeatable way to plan a drone's flight instead of drawing a route from scratch every time an incident came in.",
      role: "Built the Flight Hub and helped shape mission planning, drone assignment, dispatch integration and map visualisation.",
      flow: [
        { label: "Operator", detail: "plots the route" },
        { label: "Flight Hub", detail: "React.js + Leaflet waypoints" },
        { label: "Saved mission", detail: "reusable, predefined" },
        { label: "Dispatch", detail: "drone assignment and integration" },
      ],
      results: [
        { value: "Any", label: "number of waypoints, limited only by battery" },
        { value: "Live", label: "path drawing as waypoints are edited" },
        { value: "Reuse", label: "missions saved and run again" },
      ],
    },
  },
  {
    id: "stt",
    short: "STT",
    title: "Real-Time Speech-to-Text System",
    status: "Shipped",
    summary:
      "A live bridge between the PBX and the STT server: call audio streams in, and transcription and translation stream back to the agent's screen.",
    highlights: [
      "Built the Node.js bridge that takes the live call stream, cancels noise and resamples it (e.g. 8 → 16 kHz) for the chosen STT model.",
      "Pushes transcripts and translations to the agent's screen through Pusher, live during the call.",
      "Added separate voice detection for agent and citizen audio, with configurable thresholds, buffering, segmentation, error handling and observability.",
    ],
    stack: ["Node.js", "WebSocket", "STT", "VAD", "Pusher", "Audio Processing"],
    icon: "AudioLines",
    scene: "stt",
    caseStudy: {
      context:
        "Emergency calls arrive as phone audio. Agents needed to read what the caller was saying, in their own language, while the call was still going on.",
      role: "Built the Node.js bridge between the PBX and the STT server, from audio handling to the push to the agent's screen.",
      flow: [
        { label: "PBX", detail: "live call stream" },
        { label: "Node.js bridge", detail: "noise cancel, resample 8 → 16 kHz, voice detection" },
        { label: "STT server", detail: "transcription and translation" },
        { label: "Pusher", detail: "live push" },
        { label: "Agent screen", detail: "transcript during the call" },
      ],
      results: [
        { value: "< 1s", label: "from speech to transcript on the screen" },
        { value: "2", label: "separate voice detectors: agent and citizen" },
        { value: "8 → 16", label: "kHz resampling for the chosen model" },
      ],
    },
  },
  {
    id: "erss",
    short: "ERSS",
    title: "Emergency Response Support System",
    status: "Shipped",
    summary:
      "A comprehensive emergency response platform integrating Computer-Aided Dispatch (CAD), GIS-based location management, real-time call handling, incident tracking and resource dispatch workflows.",
    highlights: [
      "Built real-time CAD workflows in React.js for SOS alerts, calls, assignment and live incidents, used by up to 50 operators.",
      "Built live vehicle tracking and station geofencing on Leaflet across 700+ stations, keeping 100-200 active complaints on screen.",
      "Added Pusher/WebSocket event flows so alerts, vehicle positions and transcripts update live, with no page refresh.",
    ],
    stack: ["React.js", "Node.js", "Leaflet", "WebSocket", "Pusher", "GIS"],
    icon: "Navigation",
    scene: "erss",
    caseStudy: {
      context:
        "Telangana Police dispatchers handle SOS alerts, calls and incidents all at once, so the screens had to stay current without anyone refreshing them.",
      role: "Built the React.js dispatch workflows, the Leaflet vehicle and station maps, and the live event flows behind them.",
      flow: [
        { label: "SOS and calls", detail: "alerts, vehicles, transcripts" },
        { label: "Pusher / WebSocket", detail: "live events" },
        { label: "React.js CAD screens", detail: "assignment and live incidents" },
        { label: "Leaflet map", detail: "vehicles and station geofences" },
      ],
      results: [
        { value: "50", label: "operators working at the same time" },
        { value: "700+", label: "stations with live geofencing" },
        { value: "100-200", label: "active complaints on screen without slowing down" },
      ],
    },
  },
];
