export const LANGS = ["pt", "en"] as const;
export type Lang = (typeof LANGS)[number];

/** Item de texto simples, no formato `{ t }` usado pelo design. */
export interface TextItem {
  t: string;
}

/** Par rótulo/valor (fatos do hero, formação). */
export interface KeyValue {
  k: string;
  v: string;
}

export interface Nav {
  results: string;
  exp: string;
  proj: string;
  stack: string;
  contact: string;
}

export interface FormCopy {
  stepOf: string;
  q1: string;
  ph1: string;
  q2: string;
  opts: TextItem[];
  q3: string;
  phEmail: string;
  phMsg: string;
  next: string;
  back: string;
  send: string;
  errName: string;
  errEmail: string;
  thanks: string;
  thanks2: string;
  again: string;
  or: string;
}

export interface Result {
  /** Variação exibida, ex.: "−38%", "+7". */
  delta: string;
  label: string;
  before: string;
  after: string;
  text: string;
}

export interface Role {
  title: string;
  /** Vazio quando a empresa tem um único cargo. */
  period: string;
  points: TextItem[];
}

export interface Job {
  org: string;
  /** Empresa sem `stack` não mostra a linha Stack. */
  stack?: string[];
  where: string;
  period: string;
  roles: Role[];
}

export interface Project {
  name: string;
  stack: string;
  text: string;
  ai: string;
  demoLabel: string;
  codeLabel: string;
  demo: string;
  code: string;
}

export interface StackGroup {
  label: string;
  items: string;
}

export interface Content {
  nav: Nav;
  role: string;
  location: string;
  heroLine: string;
  ctaExp: string;
  ctaContact: string;
  ctaCv: string;
  ctaCvShort: string;
  form: FormCopy;
  flipPre: string;
  flip: TextItem[];
  sum: KeyValue[];
  resultsTitle: string;
  results: Result[];
  expTitle: string;
  jobs: Job[];
  projTitle: string;
  proj: Project;
  stackTitle: string;
  stack: StackGroup[];
  eduTitle: string;
  edu: KeyValue[];
  contactTitle: string;
  contactText: string;
  email: string;
  github: string;
  githubUrl: string;
  linkedin: string;
  linkedinUrl: string;
}
