function renderIcon(name, className = "") {
  const props = 'viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';
  const cls = className ? ` class="${className}"` : "";
  const icons = {
    "arrow-right": `<svg ${props}${cls}><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
    "arrow-left": `<svg ${props}${cls}><path d="M19 12H5"></path><path d="m12 19-7-7 7-7"></path></svg>`,
    menu: `<svg ${props}${cls}><path d="M4 6h16"></path><path d="M4 12h16"></path><path d="M4 18h16"></path></svg>`,
    x: `<svg ${props}${cls}><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>`,
    mail: `<svg ${props}${cls}><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 6 9-6"></path></svg>`,
    github: `<svg ${props} viewBox="0 0 24 24"${cls}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`,
    linkedin: `<svg ${props}${cls}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V8h4v2a4.1 4.1 0 0 1 2-2z"></path><rect x="2" y="9" width="4" height="13" rx="1"></rect><circle cx="4" cy="4" r="2"></circle></svg>`,
    "calendar-days": `<svg ${props}${cls}><rect x="3" y="5" width="18" height="16" rx="2"></rect><path d="M8 3v4"></path><path d="M16 3v4"></path><path d="M3 11h18"></path></svg>`,
    clock: `<svg ${props}${cls}><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 3"></path></svg>`,
    history: `<svg ${props}${cls}><path d="M3 12a9 9 0 1 0 3-6.7"></path><path d="M3 4v4h4"></path><path d="M12 7v5l3 2"></path></svg>`,
  };
  return icons[name] ?? "";
}

export { renderIcon };

