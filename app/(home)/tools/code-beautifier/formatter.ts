export const languages = {
  html: {
    name: "HTML",
    parser: "html",
    sample:
      '<article class="card"><h2>Weekend in Lisbon</h2><p>Three days by the Atlantic.</p><a href="/trips/lisbon">Read the guide</a></article>',
  },
  css: {
    name: "CSS",
    parser: "css",
    sample:
      ".card{display:grid;gap:12px;padding:24px;border-radius:20px;background:#151927;color:white}",
  },
  js: {
    name: "JavaScript",
    parser: "babel",
    sample:
      'const trips=[{city:"Lisbon",days:3},{city:"Oslo",days:5}];const weekend=trips.filter(trip=>trip.days<=3);',
  },
  ts: {
    name: "TypeScript",
    parser: "typescript",
    sample:
      "type Trip={city:string;days:number};function isWeekend(trip:Trip):boolean{return trip.days<=3}",
  },
  json: {
    name: "JSON",
    parser: "json",
    sample:
      '{"title":"Weekends","trips":[{"city":"Lisbon","days":3},{"city":"Oslo","days":5}]}',
  },
} as const;

export type Language = keyof typeof languages;
export const limit = 100_000;

export function options(indent: string, printWidth: number) {
  return {
    tabWidth: indent === "4" ? 4 : 2,
    useTabs: indent === "tabs",
    printWidth,
  };
}

export type FormatRequest = {
  language: Language;
  source: string;
  settings: ReturnType<typeof options>;
};

export type FormatResult = { output: string } | { error: string };
