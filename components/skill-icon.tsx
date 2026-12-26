import { Binary, Boxes, Layers, Webhook } from "lucide-react";

interface SkillIconProps {
  name: string;
}

export function SkillIcon({ name }: SkillIconProps) {
  switch (name) {
    case "React.js":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087ea4" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#087ea4" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#087ea4" strokeWidth="1.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="3.8" stroke="#087ea4" strokeWidth="1.5" transform="rotate(120 12 12)" />
        </svg>
      );

    case "HTML5":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#e34f26" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#ef652a" />
          <path d="M7.6 7.5h8.8l-.2 2.2H9.9l.2 2.1h5.9l-.5 5.4L12 18.2l-3.5-1-.2-2.5h2.1l.1 1 1.5.4 1.5-.4.2-2H8.2L7.6 7.5z" fill="#fff" />
        </svg>
      );

    case "CSS":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M4 3l1.5 16.5L12 21.5l6.5-2L20 3H4z" fill="#1572b6" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12z" fill="#33a9dc" />
          <path d="M7.6 7.5h8.8l-.2 2.1h-6.3l.2 2h5.9l-.5 5.6L12 18.2l-3.5-1-.2-2.5h2.1l.1 1 1.5.4 1.5-.4.2-2H8.1l-.5-6.2z" fill="#fff" />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="#0ea5e9" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" />
        </svg>
      );

    case "Three.js":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#0c3426" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4l16 4-12 12L4 4z" />
          <path d="M6 12l6-4 2 8-8-4z" />
          <path d="M4 4l8 4M12 8l8 0M12 8l-4 12" strokeWidth="1.2" opacity="0.65" />
        </svg>
      );

    case "Python":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M11.9 3c-3.2 0-3 1.4-3 1.4v2h6.1v.8H6.8S4 6.9 4 10.6s2.5 3.6 2.5 3.6h1.5v-1.9s-.1-2.5 2.4-2.5h4.2s2.3 0 2.3-2.3V5.4S17.2 3 11.9 3zm-1.6 1.5a.8.8 0 110 1.6.8.8 0 010-1.6z" fill="#3776ab" />
          <path d="M12.1 21c3.2 0 3-1.4 3-1.4v-2H9v-.8h8.2s2.8.3 2.8-3.4-2.5-3.6-2.5-3.6H16v1.9s.1 2.5-2.4 2.5H9.4s-2.3 0-2.3 2.3v2.1S6.8 21 12.1 21zm1.6-1.5a.8.8 0 110-1.6.8.8 0 010 1.6z" fill="#eab308" />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#3c873a" />
          <path d="M12 6.8l4.5 2.6v5.2L12 17.2l-4.5-2.6V9.4L12 6.8z" fill="none" stroke="#e9f5e8" strokeWidth="1.3" />
          <circle cx="12" cy="12" r="1.5" fill="#e9f5e8" />
        </svg>
      );

    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#0c3426" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17V7h6M4 12h4.5M4 17h6" />
          <path d="M14 10l6 7M20 10l-6 7" />
        </svg>
      );

    case "Java":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" strokeLinecap="round" aria-hidden="true">
          <path d="M10.5 3.5c1.5 1.8-.8 2.8.4 4.5M14 4c1 1.3-.7 2.2.2 3.5" stroke="#ea580c" strokeWidth="1.6" />
          <path d="M6.5 11.5h9v3.2a4.5 4.5 0 01-9 0v-3.2z" fill="#1d4ed8" />
          <path d="M15.5 12.2h1.4a1.6 1.6 0 010 3.2h-1.4" stroke="#1d4ed8" strokeWidth="1.5" />
          <path d="M5 19.2c2.5 1 9.5 1 12 0" stroke="#ea580c" strokeWidth="1.7" />
        </svg>
      );

    case "C":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5z" fill="#2563eb" />
          <path d="M15.6 9.3a4.5 4.5 0 100 5.4" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#f7df1e" />
          <path d="M9.6 16.5c.3.6.7 1 1.5 1 .7 0 1.2-.3 1.2-1.4v-5.6h-1.6v5.5c0 .3-.1.4-.4.4-.2 0-.4-.1-.6-.4l-.1.5zm4.1-.2c.4.8 1.2 1.3 2.5 1.3 1.4 0 2.5-.7 2.5-2.1 0-1.2-.7-1.7-2-2.2l-.4-.2c-.6-.3-.9-.4-.9-.9 0-.3.3-.6.7-.6.4 0 .7.2 1 .6l1.2-.8c-.5-.8-1.2-1.2-2.2-1.2-1.3 0-2.2.8-2.2 1.9 0 1.1.7 1.7 1.8 2.1l.4.2c.7.3 1 .5 1 1 0 .4-.4.7-1 .7-.7 0-1.1-.3-1.4-.9l-1 .6z" fill="#18181b" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M12 2.2c.4 1.6 4.7 5.2 4.7 10.6 0 4.2-2.6 6.7-4 7.7L12 22l-.7-1.5c-1.4-1-4-3.5-4-7.7C7.3 7.4 11.6 3.8 12 2.2z" fill="#15803d" />
          <path d="M12 5.2v15.4" stroke="#bbf7d0" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="#0369a1" strokeWidth="1.7" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#0ea5e9" fillOpacity="0.18" />
          <path d="M4.5 6v12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );

    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#009688" />
          <path d="M12.8 5.2l-5.2 7.8h4l-.7 5.8 5.5-8h-4.1l.5-5.6z" fill="#fff" />
        </svg>
      );

    case "Git":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="2.2" transform="rotate(45 12 12)" fill="#f05032" />
          <circle cx="9.6" cy="9.6" r="1.4" fill="#fff" />
          <circle cx="14.4" cy="14.4" r="1.4" fill="#fff" />
          <circle cx="14.4" cy="9.6" r="1.4" fill="#fff" />
          <path d="M9.6 9.6l4.8 4.8M11 8.2l3.4 1.4" stroke="#fff" strokeWidth="1.2" />
        </svg>
      );

    case "GitHub":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" fill="#0c3426" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49v-1.72c-2.78.62-3.37-1.38-3.37-1.38-.46-1.18-1.11-1.5-1.11-1.5-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05a9.3 9.3 0 015 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.6.69.49A10.24 10.24 0 0022 12.23C22 6.58 17.52 2 12 2z" />
        </svg>
      );

    case "Postman":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#ff6c37" />
          <path d="M16.2 7.8l-5.7 5.7 1.9 1.9 3.8-7.6z" fill="#fff" />
          <path d="M8.1 15.9l2.4-2.4 1.9 1.9-4.3.5z" fill="#ffd6c7" />
        </svg>
      );

    case "VS Code":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M16.8 2.6l4.2 2v14.8l-4.2 2-9.6-8.4L4.2 15.4 2.5 14l4.1-2L2.5 10l1.7-1.4 3 2.4 9.6-8.4z" fill="#007acc" />
          <path d="M16.8 2.6v18.8l4.2-2V4.6l-4.2-2z" fill="#1f9cf0" />
        </svg>
      );

    case "Docker":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M4 13.5h15.5c-.2 3.2-2.7 6-7.2 6-4.8 0-8.3-2.6-8.3-6z" fill="#0284c7" />
          <rect x="6" y="10.2" width="2.4" height="2.4" rx="0.3" fill="#0ea5e9" />
          <rect x="9" y="10.2" width="2.4" height="2.4" rx="0.3" fill="#0ea5e9" />
          <rect x="12" y="10.2" width="2.4" height="2.4" rx="0.3" fill="#0ea5e9" />
          <rect x="9" y="7.2" width="2.4" height="2.4" rx="0.3" fill="#0284c7" />
          <rect x="12" y="7.2" width="2.4" height="2.4" rx="0.3" fill="#0284c7" />
          <path d="M19.5 12c.8-.5 1.7-.4 2.2.2-.3.9-1.1 1.4-2.2 1.3" fill="#0284c7" />
        </svg>
      );

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true">
          <path d="M9 3h3v6H9a3 3 0 010-6z" fill="#f24e1e" />
          <path d="M12 3h3a3 3 0 010 6h-3V3z" fill="#ff7262" />
          <path d="M12 9h3a3 3 0 110 6h-3V9z" fill="#1abcfe" />
          <path d="M9 9h3v6H9a3 3 0 010-6z" fill="#a259ff" />
          <path d="M9 15h3v3a3 3 0 11-3-3z" fill="#0acf83" />
        </svg>
      );

    case "REST APIs":
      return <Webhook size={34} strokeWidth={1.9} color="#0c3426" aria-hidden="true" />;

    case "OOP":
      return <Boxes size={34} strokeWidth={1.9} color="#0c3426" aria-hidden="true" />;

    case "DSA":
      return <Binary size={34} strokeWidth={1.9} color="#0c3426" aria-hidden="true" />;

    case "Full Stack":
      return <Layers size={34} strokeWidth={1.9} color="#0c3426" aria-hidden="true" />;

    default:
      return null;
  }
}
