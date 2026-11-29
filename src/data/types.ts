export interface Course {
  slug: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  track: 'Core Courses' | 'Short Modules';
  weeks: number;
  durationLabel: string;
  students: number;
  rating: number;
  pricePKR: number;
  isNew: boolean;
  tags: string[];
  description: string;
  syllabus: [string, string, string[]][];
  outcomes: string[];
  prerequisites: string[];
  instructor: { name: string; role: string; bio: string };
}

export interface Service {
  slug: string;
  name: string;
  group: string;
  sub: string;
  description: string;
  fromPKR: number | null;
  isQuote: boolean;
  turnaround: string;
  includes: string[];
  deliverables: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  excerpt: string;
  body: string[];
}

export interface Mentor {
  name: string;
  affiliation: string;
}
export interface Person {
  name: string;
  role: string;
  blurb: string;
}
export interface Resource {
  name: string;
  category: string;
  purpose: string;
  url: string;
}
export interface Faq {
  q: string;
  a: string;
}
