const shapes = {
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  diagonal: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  down: <><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></>,
  book: <><path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Z"/><path d="M12 6v14"/></>,
  flag: <><path d="M5 22V3m0 2c5-4 10 4 15 0v11c-5 4-10-4-15 0"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/></>,
  file: <><path d="M5 3h9l5 5v13H5z"/><path d="M14 3v6h5m-10 4h6m-6 4h6"/></>,
  building: <><path d="m3 8 9-5 9 5H3Zm2 12h14M3 22h18M7 10v8m5-8v8m5-8v8"/></>,
  chevron: <path d="m9 6 6 6-6 6"/>,
};

export function Icon({ name, size = 20, className }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{shapes[name]}</svg>;
}
