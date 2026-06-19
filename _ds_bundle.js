/* @ds-bundle: {"format":3,"namespace":"APIGlobalSolutionsDesignSystem_9a6943","components":[],"sourceHashes":{"ui_kits/ops-hub/Core-bundle.jsx":"ddcc9be300bf","ui_kits/ops-hub/Core.jsx":"1118bc311872","ui_kits/ops-hub/Overview.jsx":"1aa457cf5db7","ui_kits/ops-hub/Screens.jsx":"dbb73dc1c055"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.APIGlobalSolutionsDesignSystem_9a6943 = window.APIGlobalSolutionsDesignSystem_9a6943 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// ui_kits/ops-hub/Core-bundle.jsx
try { (() => {
// Core foundation components (sidebar, topbar, KPI, table, badges, alerts)
// Uses global window assignment for cross-script sharing.
const {
  useState
} = React;
const cx = (...a) => a.filter(Boolean).join(' ');

// ───────── ICONS (Lucide-style, 2px stroke, round caps) ─────────
const Ico = ({
  name,
  size = 16,
  className = ''
}) => {
  const p = {
    home: 'M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10',
    hotel: 'M3 21V8l9-5 9 5v13M3 21h18M9 21v-7h6v7',
    bed: 'M2 9v11M22 20V13a4 4 0 00-4-4H2M2 13h20M7 9V6h10v3',
    plane: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 10-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z',
    bus: 'M4 6h14a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2zM2 12h20M8 6v6M16 6v6',
    alert: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01',
    dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6',
    users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    calendar: 'M3 4h18v18H3V4zM16 2v4M8 2v4M3 10h18',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35',
    bell: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0',
    filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
    plus: 'M12 5v14M5 12h14',
    check: 'M20 6L9 17l-5-5',
    chev: 'M6 9l6 6 6-6',
    ext: 'M7 17L17 7M7 7h10v10',
    globe: 'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    arrow: 'M5 12h14M13 5l7 7-7 7',
    chart: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    file: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6',
    download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3'
  }[name] || '';
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className
  }, /*#__PURE__*/React.createElement("path", {
    d: p
  }));
};

// ───────── SIDEBAR ─────────
const NavItem = ({
  icon,
  label,
  active,
  badge,
  onClick
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  className: cx("w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13.5px] transition-all", active ? "bg-[#273B6E] text-white" : "text-white/60 hover:text-white hover:bg-white/5")
}, /*#__PURE__*/React.createElement("span", {
  className: active ? "text-[#78BC43]" : "text-white/50"
}, /*#__PURE__*/React.createElement(Ico, {
  name: icon,
  size: 16
})), /*#__PURE__*/React.createElement("span", {
  className: "flex-1 text-left"
}, label), badge != null && /*#__PURE__*/React.createElement("span", {
  className: cx("text-[10px] font-bold px-1.5 h-4 rounded flex items-center justify-center", active ? "bg-[#78BC43] text-[#0B1428]" : "bg-white/10 text-white/70")
}, badge));
const Sidebar = ({
  active,
  setActive
}) => /*#__PURE__*/React.createElement("aside", {
  className: "w-[232px] bg-[#0B1428] text-white flex flex-col h-screen shrink-0"
}, /*#__PURE__*/React.createElement("div", {
  className: "px-4 py-5 flex items-center gap-2 border-b border-white/5"
}, /*#__PURE__*/React.createElement("img", {
  src: window.__resources.logoWhite,
  className: "h-6",
  alt: "API"
}), /*#__PURE__*/React.createElement("span", {
  className: "text-[10px] font-bold tracking-[.18em] text-[#78BC43] uppercase"
}, "Ops Hub")), /*#__PURE__*/React.createElement("nav", {
  className: "flex-1 overflow-auto p-2 space-y-0.5"
}, /*#__PURE__*/React.createElement(NavItem, {
  icon: "home",
  label: "Overview",
  active: active === 'Overview',
  onClick: () => setActive('Overview')
}), /*#__PURE__*/React.createElement("div", {
  className: "text-[9.5px] tracking-[.18em] uppercase text-white/30 font-bold px-3 pt-4 pb-1"
}, "Planning"), /*#__PURE__*/React.createElement(NavItem, {
  icon: "hotel",
  label: "Sourcing",
  onClick: () => setActive('Sourcing'),
  active: active === 'Sourcing'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "bed",
  label: "Crew lodging",
  badge: "3",
  active: active === 'Crew lodging',
  onClick: () => setActive('Crew lodging')
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "bus",
  label: "Ground transport",
  onClick: () => setActive('Ground transport'),
  active: active === 'Ground transport'
}), /*#__PURE__*/React.createElement("div", {
  className: "text-[9.5px] tracking-[.18em] uppercase text-white/30 font-bold px-3 pt-4 pb-1"
}, "Operations"), /*#__PURE__*/React.createElement(NavItem, {
  icon: "alert",
  label: "IROPS",
  badge: "12",
  onClick: () => setActive('IROPS'),
  active: active === 'IROPS'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "dollar",
  label: "Billing",
  onClick: () => setActive('Billing'),
  active: active === 'Billing'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "chart",
  label: "Reporting",
  onClick: () => setActive('Reporting'),
  active: active === 'Reporting'
})), /*#__PURE__*/React.createElement("div", {
  className: "p-3 border-t border-white/5 flex items-center gap-3"
}, /*#__PURE__*/React.createElement("div", {
  className: "w-8 h-8 rounded-full bg-[#273B6E] flex items-center justify-center text-[12px] font-bold"
}, "MR"), /*#__PURE__*/React.createElement("div", {
  className: "flex-1 min-w-0"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[12.5px] font-semibold truncate"
}, "M. Rojas"), /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] text-white/50 truncate"
}, "Ops Director \xB7 CX")), /*#__PURE__*/React.createElement("button", {
  className: "text-white/50 hover:text-white"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "settings",
  size: 16
}))));

// ───────── TOPBAR ─────────
const Topbar = ({
  title,
  subtitle
}) => /*#__PURE__*/React.createElement("header", {
  className: "h-[64px] border-b border-[#EEF0F5] bg-white px-7 flex items-center justify-between shrink-0"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#4A8524]"
}, "Week of May 12, 2026"), /*#__PURE__*/React.createElement("h1", {
  className: "font-[800] text-[22px] text-[#18264B] tracking-[-.015em] leading-[1.15]"
}, title)), /*#__PURE__*/React.createElement("div", {
  className: "flex items-center gap-2"
}, /*#__PURE__*/React.createElement("div", {
  className: "flex items-center gap-2 h-9 px-3 bg-[#F7F8FB] rounded-lg border border-[#EEF0F5] w-[280px]"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "search",
  size: 14,
  className: "text-[#8C95A6]"
}), /*#__PURE__*/React.createElement("input", {
  placeholder: "Find booking, PNR, property\u2026",
  className: "flex-1 bg-transparent outline-none text-[13px] placeholder:text-[#8C95A6]"
}), /*#__PURE__*/React.createElement("span", {
  className: "font-mono text-[10px] text-[#8C95A6] bg-white border border-[#E4E7EE] rounded px-1.5 py-[1px]"
}, "\u2318K")), /*#__PURE__*/React.createElement("button", {
  className: "h-9 w-9 rounded-lg border border-[#E4E7EE] bg-white flex items-center justify-center text-[#3F4754] hover:border-[#273B6E] relative"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "bell",
  size: 16
}), /*#__PURE__*/React.createElement("span", {
  className: "absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#78BC43] ring-2 ring-white"
})), /*#__PURE__*/React.createElement("button", {
  className: "h-9 px-4 rounded-lg bg-[#273B6E] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#1F3160]"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "plus",
  size: 14
}), "New booking")));

// ───────── KPI CARD ─────────
const KPI = ({
  label,
  value,
  delta,
  deltaKind = 'up',
  sparkPath,
  color
}) => /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl p-4 hover:shadow-[0_4px_10px_-2px_rgba(39,59,110,.10)] transition-shadow"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#8C95A6]"
}, label), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[30px] text-[#18264B] tracking-[-.02em] leading-[1.1] mt-1 tabular-nums"
}, value), /*#__PURE__*/React.createElement("div", {
  className: "flex items-center justify-between mt-2"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[12px] flex items-center gap-1.5"
}, /*#__PURE__*/React.createElement("span", {
  className: cx("font-bold", deltaKind === 'up' ? "text-[#2E8F3E]" : deltaKind === 'down' ? "text-[#C6342C]" : "text-[#273B6E]")
}, deltaKind === 'up' ? '↑' : deltaKind === 'down' ? '↓' : '—', " ", delta), /*#__PURE__*/React.createElement("span", {
  className: "text-[#8C95A6]"
}, "vs last wk")), /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 80 24",
  preserveAspectRatio: "none",
  width: "80",
  height: "24"
}, /*#__PURE__*/React.createElement("path", {
  d: sparkPath,
  fill: "none",
  stroke: color,
  strokeWidth: "1.8"
}))));

// ───────── BADGE ─────────
const StatusBadge = ({
  kind = 'g',
  children
}) => {
  const m = {
    g: 'bg-[#E9F6EC] text-[#2E8F3E]',
    a: 'bg-[#FDF3E0] text-[#C47A0B]',
    r: 'bg-[#FBECEB] text-[#C6342C]',
    n: 'bg-[#EEF1F8] text-[#273B6E]',
    gh: 'bg-white border border-[#D4D9E1] text-[#5B6472]'
  };
  return /*#__PURE__*/React.createElement("span", {
    className: cx("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold", m[kind])
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-current"
  }), children);
};
Object.assign(window, {
  Ico,
  Sidebar,
  Topbar,
  KPI,
  StatusBadge,
  NavItem,
  cx
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops-hub/Core-bundle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ops-hub/Core.jsx
try { (() => {
// Core foundation components (sidebar, topbar, KPI, table, badges, alerts)
// Uses global window assignment for cross-script sharing.
const {
  useState
} = React;
const cx = (...a) => a.filter(Boolean).join(' ');

// ───────── ICONS (Lucide-style, 2px stroke, round caps) ─────────
const Ico = ({
  name,
  size = 16,
  className = ''
}) => {
  const p = {
    home: 'M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10',
    hotel: 'M3 21V8l9-5 9 5v13M3 21h18M9 21v-7h6v7',
    bed: 'M2 9v11M22 20V13a4 4 0 00-4-4H2M2 13h20M7 9V6h10v3',
    plane: 'M21 16v-2l-8-5V3.5a1.5 1.5 0 10-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z',
    bus: 'M4 6h14a2 2 0 012 2v9a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2zM2 12h20M8 6v6M16 6v6',
    alert: 'M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0zM12 9v4M12 17h.01',
    dollar: 'M12 1v22M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6',
    users: 'M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    calendar: 'M3 4h18v18H3V4zM16 2v4M8 2v4M3 10h18',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35',
    bell: 'M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0',
    filter: 'M22 3H2l8 9.46V19l4 2v-8.54L22 3z',
    plus: 'M12 5v14M5 12h14',
    check: 'M20 6L9 17l-5-5',
    chev: 'M6 9l6 6 6-6',
    ext: 'M7 17L17 7M7 7h10v10',
    globe: 'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z',
    settings: 'M12 15a3 3 0 100-6 3 3 0 000 6z',
    more: 'M5 12h.01M12 12h.01M19 12h.01',
    arrow: 'M5 12h14M13 5l7 7-7 7',
    chart: 'M3 3v18h18M7 14l4-4 4 4 6-6',
    file: 'M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6',
    download: 'M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3'
  }[name] || '';
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: className
  }, /*#__PURE__*/React.createElement("path", {
    d: p
  }));
};

// ───────── SIDEBAR ─────────
const NavItem = ({
  icon,
  label,
  active,
  badge,
  onClick
}) => /*#__PURE__*/React.createElement("button", {
  onClick: onClick,
  className: cx("w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13.5px] transition-all", active ? "bg-[#273B6E] text-white" : "text-white/60 hover:text-white hover:bg-white/5")
}, /*#__PURE__*/React.createElement("span", {
  className: active ? "text-[#78BC43]" : "text-white/50"
}, /*#__PURE__*/React.createElement(Ico, {
  name: icon,
  size: 16
})), /*#__PURE__*/React.createElement("span", {
  className: "flex-1 text-left"
}, label), badge != null && /*#__PURE__*/React.createElement("span", {
  className: cx("text-[10px] font-bold px-1.5 h-4 rounded flex items-center justify-center", active ? "bg-[#78BC43] text-[#0B1428]" : "bg-white/10 text-white/70")
}, badge));
const Sidebar = ({
  active,
  setActive
}) => /*#__PURE__*/React.createElement("aside", {
  className: "w-[232px] bg-[#0B1428] text-white flex flex-col h-screen shrink-0"
}, /*#__PURE__*/React.createElement("div", {
  className: "px-4 py-5 flex items-center gap-2 border-b border-white/5"
}, /*#__PURE__*/React.createElement("img", {
  src: "../../assets/api-logo-white.svg",
  className: "h-6",
  alt: "API"
}), /*#__PURE__*/React.createElement("span", {
  className: "text-[10px] font-bold tracking-[.18em] text-[#78BC43] uppercase"
}, "Ops Hub")), /*#__PURE__*/React.createElement("nav", {
  className: "flex-1 overflow-auto p-2 space-y-0.5"
}, /*#__PURE__*/React.createElement(NavItem, {
  icon: "home",
  label: "Overview",
  active: active === 'Overview',
  onClick: () => setActive('Overview')
}), /*#__PURE__*/React.createElement("div", {
  className: "text-[9.5px] tracking-[.18em] uppercase text-white/30 font-bold px-3 pt-4 pb-1"
}, "Planning"), /*#__PURE__*/React.createElement(NavItem, {
  icon: "hotel",
  label: "Sourcing",
  onClick: () => setActive('Sourcing'),
  active: active === 'Sourcing'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "bed",
  label: "Crew lodging",
  badge: "3",
  active: active === 'Crew lodging',
  onClick: () => setActive('Crew lodging')
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "bus",
  label: "Ground transport",
  onClick: () => setActive('Ground transport'),
  active: active === 'Ground transport'
}), /*#__PURE__*/React.createElement("div", {
  className: "text-[9.5px] tracking-[.18em] uppercase text-white/30 font-bold px-3 pt-4 pb-1"
}, "Operations"), /*#__PURE__*/React.createElement(NavItem, {
  icon: "alert",
  label: "IROPS",
  badge: "12",
  onClick: () => setActive('IROPS'),
  active: active === 'IROPS'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "dollar",
  label: "Billing",
  onClick: () => setActive('Billing'),
  active: active === 'Billing'
}), /*#__PURE__*/React.createElement(NavItem, {
  icon: "chart",
  label: "Reporting",
  onClick: () => setActive('Reporting'),
  active: active === 'Reporting'
})), /*#__PURE__*/React.createElement("div", {
  className: "p-3 border-t border-white/5 flex items-center gap-3"
}, /*#__PURE__*/React.createElement("div", {
  className: "w-8 h-8 rounded-full bg-[#273B6E] flex items-center justify-center text-[12px] font-bold"
}, "MR"), /*#__PURE__*/React.createElement("div", {
  className: "flex-1 min-w-0"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[12.5px] font-semibold truncate"
}, "M. Rojas"), /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] text-white/50 truncate"
}, "Ops Director \xB7 CX")), /*#__PURE__*/React.createElement("button", {
  className: "text-white/50 hover:text-white"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "settings",
  size: 16
}))));

// ───────── TOPBAR ─────────
const Topbar = ({
  title,
  subtitle
}) => /*#__PURE__*/React.createElement("header", {
  className: "h-[64px] border-b border-[#EEF0F5] bg-white px-7 flex items-center justify-between shrink-0"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#4A8524]"
}, "Week of May 12, 2026"), /*#__PURE__*/React.createElement("h1", {
  className: "font-[800] text-[22px] text-[#18264B] tracking-[-.015em] leading-[1.15]"
}, title)), /*#__PURE__*/React.createElement("div", {
  className: "flex items-center gap-2"
}, /*#__PURE__*/React.createElement("div", {
  className: "flex items-center gap-2 h-9 px-3 bg-[#F7F8FB] rounded-lg border border-[#EEF0F5] w-[280px]"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "search",
  size: 14,
  className: "text-[#8C95A6]"
}), /*#__PURE__*/React.createElement("input", {
  placeholder: "Find booking, PNR, property\u2026",
  className: "flex-1 bg-transparent outline-none text-[13px] placeholder:text-[#8C95A6]"
}), /*#__PURE__*/React.createElement("span", {
  className: "font-mono text-[10px] text-[#8C95A6] bg-white border border-[#E4E7EE] rounded px-1.5 py-[1px]"
}, "\u2318K")), /*#__PURE__*/React.createElement("button", {
  className: "h-9 w-9 rounded-lg border border-[#E4E7EE] bg-white flex items-center justify-center text-[#3F4754] hover:border-[#273B6E] relative"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "bell",
  size: 16
}), /*#__PURE__*/React.createElement("span", {
  className: "absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#78BC43] ring-2 ring-white"
})), /*#__PURE__*/React.createElement("button", {
  className: "h-9 px-4 rounded-lg bg-[#273B6E] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 hover:bg-[#1F3160]"
}, /*#__PURE__*/React.createElement(Ico, {
  name: "plus",
  size: 14
}), "New booking")));

// ───────── KPI CARD ─────────
const KPI = ({
  label,
  value,
  delta,
  deltaKind = 'up',
  sparkPath,
  color
}) => /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl p-4 hover:shadow-[0_4px_10px_-2px_rgba(39,59,110,.10)] transition-shadow"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#8C95A6]"
}, label), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[30px] text-[#18264B] tracking-[-.02em] leading-[1.1] mt-1 tabular-nums"
}, value), /*#__PURE__*/React.createElement("div", {
  className: "flex items-center justify-between mt-2"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[12px] flex items-center gap-1.5"
}, /*#__PURE__*/React.createElement("span", {
  className: cx("font-bold", deltaKind === 'up' ? "text-[#2E8F3E]" : deltaKind === 'down' ? "text-[#C6342C]" : "text-[#273B6E]")
}, deltaKind === 'up' ? '↑' : deltaKind === 'down' ? '↓' : '—', " ", delta), /*#__PURE__*/React.createElement("span", {
  className: "text-[#8C95A6]"
}, "vs last wk")), /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 80 24",
  preserveAspectRatio: "none",
  width: "80",
  height: "24"
}, /*#__PURE__*/React.createElement("path", {
  d: sparkPath,
  fill: "none",
  stroke: color,
  strokeWidth: "1.8"
}))));

// ───────── BADGE ─────────
const StatusBadge = ({
  kind = 'g',
  children
}) => {
  const m = {
    g: 'bg-[#E9F6EC] text-[#2E8F3E]',
    a: 'bg-[#FDF3E0] text-[#C47A0B]',
    r: 'bg-[#FBECEB] text-[#C6342C]',
    n: 'bg-[#EEF1F8] text-[#273B6E]',
    gh: 'bg-white border border-[#D4D9E1] text-[#5B6472]'
  };
  return /*#__PURE__*/React.createElement("span", {
    className: cx("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold", m[kind])
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-current"
  }), children);
};
Object.assign(window, {
  Ico,
  Sidebar,
  Topbar,
  KPI,
  StatusBadge,
  NavItem,
  cx
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops-hub/Core.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ops-hub/Overview.jsx
try { (() => {
// Dashboard screens for the Ops Hub UI kit.
const {
  useState: useSt
} = React;

// ───────── OVERVIEW SCREEN ─────────
const OverviewScreen = () => {
  return /*#__PURE__*/React.createElement("div", {
    className: "p-7 space-y-6 max-w-[1280px]"
  }, /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-4 gap-4"
  }, /*#__PURE__*/React.createElement(KPI, {
    label: "Rooms confirmed",
    value: "3,241",
    delta: "4.2%",
    deltaKind: "up",
    color: "#78BC43",
    sparkPath: "M0,20 L10,16 L20,18 L30,12 L40,14 L50,8 L60,10 L70,5 L80,6"
  }), /*#__PURE__*/React.createElement(KPI, {
    label: "IROPS events (24h)",
    value: "12",
    delta: "2",
    deltaKind: "down",
    color: "#C6342C",
    sparkPath: "M0,18 L15,14 L30,16 L45,10 L60,12 L80,5"
  }), /*#__PURE__*/React.createElement(KPI, {
    label: "Avg cost / room-night",
    value: "$138",
    delta: "$4",
    deltaKind: "up",
    color: "#273B6E",
    sparkPath: "M0,10 L15,14 L30,12 L45,15 L60,17 L80,20"
  }), /*#__PURE__*/React.createElement(KPI, {
    label: "Active contracts",
    value: "186",
    delta: "0.0%",
    deltaKind: "neutral",
    color: "#8C95A6",
    sparkPath: "M0,14 L15,14 L30,14 L45,13 L60,14 L80,13"
  })), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-3 gap-4"
  }, /*#__PURE__*/React.createElement("div", {
    className: "col-span-2 bg-white border border-[#EEF0F5] rounded-xl p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-4"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#8C95A6]"
  }, "Crew room-nights"), /*#__PURE__*/React.createElement("div", {
    className: "font-[800] text-[20px] text-[#18264B] tracking-[-.015em]"
  }, "By region, last 30 days")), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-1 text-[12px]"
  }, /*#__PURE__*/React.createElement("button", {
    className: "px-2.5 py-1 rounded-md bg-[#EEF1F8] text-[#273B6E] font-semibold"
  }, "30d"), /*#__PURE__*/React.createElement("button", {
    className: "px-2.5 py-1 rounded-md text-[#5B6472] hover:bg-[#F7F8FB]"
  }, "90d"), /*#__PURE__*/React.createElement("button", {
    className: "px-2.5 py-1 rounded-md text-[#5B6472] hover:bg-[#F7F8FB]"
  }, "YTD"))), /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 640 220",
    className: "w-full h-[220px]"
  }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
    id: "ga",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#78BC43",
    stopOpacity: ".35"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#78BC43",
    stopOpacity: "0"
  })), /*#__PURE__*/React.createElement("linearGradient", {
    id: "gb",
    x1: "0",
    y1: "0",
    x2: "0",
    y2: "1"
  }, /*#__PURE__*/React.createElement("stop", {
    offset: "0%",
    stopColor: "#273B6E",
    stopOpacity: ".3"
  }), /*#__PURE__*/React.createElement("stop", {
    offset: "100%",
    stopColor: "#273B6E",
    stopOpacity: "0"
  }))), [0, 55, 110, 165, 220].map((y, i) => /*#__PURE__*/React.createElement("line", {
    key: i,
    x1: "0",
    y1: y,
    x2: "640",
    y2: y,
    stroke: "#EEF0F5"
  })), /*#__PURE__*/React.createElement("path", {
    d: "M0,180 L50,160 L100,170 L150,130 L200,145 L250,110 L300,125 L350,80 L400,95 L450,60 L500,75 L550,50 L600,65 L640,45 L640,220 L0,220 Z",
    fill: "url(#ga)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,180 L50,160 L100,170 L150,130 L200,145 L250,110 L300,125 L350,80 L400,95 L450,60 L500,75 L550,50 L600,65 L640,45",
    fill: "none",
    stroke: "#78BC43",
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,195 L50,185 L100,175 L150,165 L200,150 L250,155 L300,140 L350,135 L400,120 L450,130 L500,115 L550,105 L600,110 L640,95 L640,220 L0,220 Z",
    fill: "url(#gb)"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,195 L50,185 L100,175 L150,165 L200,150 L250,155 L300,140 L350,135 L400,120 L450,130 L500,115 L550,105 L600,110 L640,95",
    fill: "none",
    stroke: "#273B6E",
    strokeWidth: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0,205 L50,200 L100,195 L150,190 L200,180 L250,185 L300,170 L350,175 L400,165 L450,160 L500,155 L550,150 L600,145 L640,138",
    fill: "none",
    stroke: "#C47A0B",
    strokeWidth: "2.5",
    strokeDasharray: "4 3"
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex items-center gap-5 text-[11.5px] text-[#5B6472] mt-2 pt-3 border-t border-[#F2F4F8]"
  }, /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-sm bg-[#78BC43]"
  }), "Americas"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-sm bg-[#273B6E]"
  }), "EMEA"), /*#__PURE__*/React.createElement("span", {
    className: "flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-2.5 h-2.5 rounded-sm bg-[#C47A0B]"
  }), "APAC"))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-[#EEF0F5] rounded-xl p-5"
  }, /*#__PURE__*/React.createElement("div", {
    className: "flex items-center justify-between mb-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "font-[800] text-[15px] text-[#18264B]"
  }, "Live activity"), /*#__PURE__*/React.createElement("span", {
    className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#4A8524] flex items-center gap-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: "w-1.5 h-1.5 rounded-full bg-[#78BC43] animate-pulse"
  }), "Live")), /*#__PURE__*/React.createElement("div", {
    className: "space-y-3.5"
  }, [{
    t: 'BA 178 arrival confirmed',
    s: 'Hilton Midtown · 14 rooms',
    ago: '2m',
    kind: 'g'
  }, {
    t: 'Rate addendum drafted',
    s: 'Sofitel CDG · expires in 4d',
    ago: '11m',
    kind: 'a'
  }, {
    t: 'IROPS · JL 006 delay 5h',
    s: '22 crew · relocation needed',
    ago: '18m',
    kind: 'r'
  }, {
    t: 'Invoice batch reconciled',
    s: '186 properties · $1.42M',
    ago: '42m',
    kind: 'n'
  }].map((x, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "flex gap-3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "pt-1.5"
  }, /*#__PURE__*/React.createElement("span", {
    className: cx("block w-2 h-2 rounded-full", x.kind === 'g' ? 'bg-[#78BC43]' : x.kind === 'a' ? 'bg-[#C47A0B]' : x.kind === 'r' ? 'bg-[#C6342C]' : 'bg-[#273B6E]')
  })), /*#__PURE__*/React.createElement("div", {
    className: "flex-1 min-w-0"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text-[13px] font-semibold text-[#18264B] leading-snug"
  }, x.t), /*#__PURE__*/React.createElement("div", {
    className: "text-[11.5px] text-[#5B6472]"
  }, x.s)), /*#__PURE__*/React.createElement("div", {
    className: "text-[10.5px] text-[#8C95A6] font-mono pt-1"
  }, x.ago)))))), /*#__PURE__*/React.createElement("div", {
    className: "bg-white border border-[#EEF0F5] rounded-xl overflow-hidden"
  }, /*#__PURE__*/React.createElement("div", {
    className: "px-5 py-4 flex items-center justify-between border-b border-[#EEF0F5]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "font-[800] text-[15px] text-[#18264B]"
  }, "Today's rooming list"), /*#__PURE__*/React.createElement("div", {
    className: "text-[12px] text-[#8C95A6] mt-0.5"
  }, "186 properties \xB7 12 airlines \xB7 47 crews")), /*#__PURE__*/React.createElement("div", {
    className: "flex gap-2"
  }, /*#__PURE__*/React.createElement("button", {
    className: "h-8 px-3 border border-[#E4E7EE] rounded-lg text-[12.5px] font-semibold text-[#3F4754] inline-flex items-center gap-1.5 hover:border-[#273B6E]"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "filter",
    size: 13
  }), "Filter"), /*#__PURE__*/React.createElement("button", {
    className: "h-8 px-3 border border-[#E4E7EE] rounded-lg text-[12.5px] font-semibold text-[#3F4754] inline-flex items-center gap-1.5 hover:border-[#273B6E]"
  }, /*#__PURE__*/React.createElement(Ico, {
    name: "download",
    size: 13
  }), "Export"))), /*#__PURE__*/React.createElement("div", {
    className: "grid grid-cols-[1.4fr_1fr_.9fr_1fr_.8fr_.7fr] text-[10.5px] font-bold tracking-[.06em] uppercase text-[#8C95A6] bg-[#F7F8FB] px-5 py-2.5 border-b border-[#EEF0F5]"
  }, /*#__PURE__*/React.createElement("div", null, "Property"), /*#__PURE__*/React.createElement("div", null, "Airline \xB7 Flight"), /*#__PURE__*/React.createElement("div", null, "PNR"), /*#__PURE__*/React.createElement("div", null, "Check-in"), /*#__PURE__*/React.createElement("div", null, "Status"), /*#__PURE__*/React.createElement("div", {
    className: "text-right"
  }, "Rooms")), [{
    p: 'Hilton Midtown',
    c: 'New York · USA',
    a: 'BA · BA 178',
    pnr: '7Y2QXP',
    ci: 'May 18 · 22:40',
    s: 'Confirmed',
    k: 'g',
    r: 14
  }, {
    p: 'Sofitel CDG',
    c: 'Paris · France',
    a: 'AF · AF 011',
    pnr: 'K4QX11',
    ci: 'May 18 · 06:15',
    s: 'Pending',
    k: 'a',
    r: 8
  }, {
    p: 'Pullman HND',
    c: 'Tokyo · Japan',
    a: 'JL · JL 006',
    pnr: 'M3T0PL',
    ci: 'May 19 · 04:50',
    s: 'IROPS',
    k: 'r',
    r: 22
  }, {
    p: 'InterContinental SIN',
    c: 'Singapore',
    a: 'SQ · SQ 322',
    pnr: 'B8NXQ2',
    ci: 'May 19 · 07:30',
    s: 'Confirmed',
    k: 'g',
    r: 11
  }, {
    p: 'Hyatt Regency DXB',
    c: 'Dubai · UAE',
    a: 'EK · EK 204',
    pnr: 'L1WK09',
    ci: 'May 20 · 02:10',
    s: 'Confirmed',
    k: 'g',
    r: 18
  }, {
    p: 'Hilton Doha',
    c: 'Doha · Qatar',
    a: 'QR · QR 722',
    pnr: 'R9TZC5',
    ci: 'May 20 · 23:55',
    s: 'In review',
    k: 'n',
    r: 9
  }].map((r, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "grid grid-cols-[1.4fr_1fr_.9fr_1fr_.8fr_.7fr] px-5 py-3 text-[13px] items-center border-b border-[#F2F4F8] last:border-0 hover:bg-[#FAFBFD]"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    className: "font-semibold text-[#18264B]"
  }, r.p), /*#__PURE__*/React.createElement("div", {
    className: "text-[11.5px] text-[#8C95A6]"
  }, r.c)), /*#__PURE__*/React.createElement("div", {
    className: "text-[#5B6472]"
  }, r.a), /*#__PURE__*/React.createElement("div", {
    className: "font-mono font-semibold text-[#273B6E]"
  }, r.pnr), /*#__PURE__*/React.createElement("div", {
    className: "text-[#5B6472]"
  }, r.ci), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusBadge, {
    kind: r.k
  }, r.s)), /*#__PURE__*/React.createElement("div", {
    className: "text-right font-mono font-semibold tabular-nums"
  }, r.r)))));
};
window.OverviewScreen = OverviewScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops-hub/Overview.jsx", error: String((e && e.message) || e) }); }

// ui_kits/ops-hub/Screens.jsx
try { (() => {
// Secondary screens: IROPS response + Billing
const IROPSScreen = () => /*#__PURE__*/React.createElement("div", {
  className: "p-7 space-y-5 max-w-[1280px]"
}, /*#__PURE__*/React.createElement("div", {
  className: "bg-gradient-to-br from-[#0B1428] to-[#273B6E] rounded-2xl p-6 text-white relative overflow-hidden"
}, /*#__PURE__*/React.createElement("div", {
  className: "absolute top-4 right-4 opacity-10 text-[180px] font-[300] leading-none select-none"
}, "+"), /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#78BC43]"
}, "Active IROPS \xB7 May 18"), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[28px] tracking-[-.015em] mt-1"
}, "12 events impacting 184 crew"), /*#__PURE__*/React.createElement("div", {
  className: "flex gap-6 mt-4 text-[13px]"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "font-mono text-[20px] font-bold"
}, "08"), /*#__PURE__*/React.createElement("span", {
  className: "text-white/60 ml-2"
}, "Delays")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "font-mono text-[20px] font-bold"
}, "03"), /*#__PURE__*/React.createElement("span", {
  className: "text-white/60 ml-2"
}, "Diversions")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
  className: "font-mono text-[20px] font-bold"
}, "01"), /*#__PURE__*/React.createElement("span", {
  className: "text-white/60 ml-2"
}, "Cancellation")))), /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl p-5"
}, /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[16px] text-[#18264B] mb-4"
}, "Response queue"), [{
  f: 'JL 006',
  r: 'HND → JFK · +5h delay',
  crew: 22,
  sug: 'Pullman HND · 14 rms · 8 relocate to Villa Fontaine'
}, {
  f: 'AF 011',
  r: 'JFK → CDG · diverted LHR',
  crew: 14,
  sug: 'Park Plaza Westminster · 14 rms confirmed'
}, {
  f: 'EK 204',
  r: 'DXB → JFK · 3h delay',
  crew: 12,
  sug: 'Hyatt Regency DXB extended stay · 12 rms held'
}].map((x, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  className: "grid grid-cols-[120px_1fr_auto] gap-4 items-center py-4 border-b border-[#F2F4F8] last:border-0"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "font-mono font-bold text-[#273B6E] text-[15px]"
}, x.f), /*#__PURE__*/React.createElement("div", {
  className: "text-[11.5px] text-[#8C95A6]"
}, x.r)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "text-[12px] text-[#5B6472] mb-1"
}, x.crew, " crew impacted"), /*#__PURE__*/React.createElement("div", {
  className: "text-[13px] font-semibold text-[#18264B]"
}, x.sug)), /*#__PURE__*/React.createElement("div", {
  className: "flex gap-2"
}, /*#__PURE__*/React.createElement("button", {
  className: "h-8 px-3 border border-[#E4E7EE] rounded-lg text-[12px] font-semibold text-[#3F4754]"
}, "Review"), /*#__PURE__*/React.createElement("button", {
  className: "h-8 px-3 bg-[#78BC43] text-[#0B1428] rounded-lg text-[12px] font-semibold"
}, "Accept & notify"))))));
const BillingScreen = () => /*#__PURE__*/React.createElement("div", {
  className: "p-7 space-y-5 max-w-[1280px]"
}, /*#__PURE__*/React.createElement("div", {
  className: "grid grid-cols-3 gap-4"
}, /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl p-4"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#8C95A6]"
}, "Awaiting reconciliation"), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[28px] text-[#18264B] tracking-[-.02em] mt-1 tabular-nums"
}, "$2.14M"), /*#__PURE__*/React.createElement("div", {
  className: "text-[11.5px] text-[#8C95A6] mt-1"
}, "412 invoices \xB7 38 properties")), /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl p-4"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#8C95A6]"
}, "Reconciled this month"), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[28px] text-[#18264B] tracking-[-.02em] mt-1 tabular-nums"
}, "$18.7M"), /*#__PURE__*/React.createElement("div", {
  className: "text-[11.5px] text-[#2E8F3E] mt-1 font-semibold"
}, "\u2191 6.1% vs last month")), /*#__PURE__*/React.createElement("div", {
  className: "bg-[#EEF1F8] rounded-xl p-4"
}, /*#__PURE__*/React.createElement("div", {
  className: "text-[10.5px] font-bold tracking-[.12em] uppercase text-[#273B6E]"
}, "Disputes"), /*#__PURE__*/React.createElement("div", {
  className: "font-[800] text-[28px] text-[#18264B] tracking-[-.02em] mt-1 tabular-nums"
}, "7 open"), /*#__PURE__*/React.createElement("div", {
  className: "text-[11.5px] text-[#5B6472] mt-1"
}, "Avg resolution 4.2 days"))), /*#__PURE__*/React.createElement("div", {
  className: "bg-white border border-[#EEF0F5] rounded-xl overflow-hidden"
}, /*#__PURE__*/React.createElement("div", {
  className: "px-5 py-4 border-b border-[#EEF0F5] font-[800] text-[15px] text-[#18264B]"
}, "Invoice batches"), /*#__PURE__*/React.createElement("div", {
  className: "grid grid-cols-[1.3fr_.9fr_.9fr_1fr_.8fr] text-[10.5px] font-bold tracking-[.06em] uppercase text-[#8C95A6] bg-[#F7F8FB] px-5 py-2.5 border-b border-[#EEF0F5]"
}, /*#__PURE__*/React.createElement("div", null, "Batch \xB7 Property"), /*#__PURE__*/React.createElement("div", null, "Period"), /*#__PURE__*/React.createElement("div", null, "Invoices"), /*#__PURE__*/React.createElement("div", null, "Amount"), /*#__PURE__*/React.createElement("div", null, "Status")), [{
  b: 'B-0418',
  p: 'Hilton Midtown',
  pd: 'Apr 2026',
  n: 48,
  a: '$184,220.00',
  s: 'Reconciled',
  k: 'g'
}, {
  b: 'B-0419',
  p: 'Sofitel CDG',
  pd: 'Apr 2026',
  n: 31,
  a: '$96,410.00',
  s: 'In review',
  k: 'n'
}, {
  b: 'B-0420',
  p: 'Pullman HND',
  pd: 'Apr 2026',
  n: 52,
  a: '$128,950.00',
  s: 'Dispute',
  k: 'r'
}, {
  b: 'B-0421',
  p: 'Hyatt DXB',
  pd: 'Apr 2026',
  n: 36,
  a: '$208,140.00',
  s: 'Reconciled',
  k: 'g'
}].map((r, i) => /*#__PURE__*/React.createElement("div", {
  key: i,
  className: "grid grid-cols-[1.3fr_.9fr_.9fr_1fr_.8fr] px-5 py-3 text-[13px] items-center border-b border-[#F2F4F8] last:border-0 hover:bg-[#FAFBFD]"
}, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
  className: "font-mono text-[12px] text-[#8C95A6]"
}, r.b), /*#__PURE__*/React.createElement("div", {
  className: "font-semibold text-[#18264B]"
}, r.p)), /*#__PURE__*/React.createElement("div", {
  className: "text-[#5B6472]"
}, r.pd), /*#__PURE__*/React.createElement("div", {
  className: "font-mono"
}, r.n), /*#__PURE__*/React.createElement("div", {
  className: "font-mono font-semibold tabular-nums"
}, r.a), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StatusBadge, {
  kind: r.k
}, r.s))))));
window.IROPSScreen = IROPSScreen;
window.BillingScreen = BillingScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/ops-hub/Screens.jsx", error: String((e && e.message) || e) }); }

})();
