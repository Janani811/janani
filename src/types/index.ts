export interface Picture {
  src: string;
  width: number;
  height: number;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  tagline: string;
  day: { title: string; text: string };
  night: { title: string; text: string; facts: string[] };
  email: string;
  resume: string; // empty = hidden
  socials: { github: string; linkedin: string; twitter: string };
}

export interface Project {
  id: number;
  title: string;
  description: string;
  cover: Picture;
  tags: string[];
  source?: string;
  adminSource?: string;
  live?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export type Moon = "crescent" | "half" | "full";

export interface Role {
  title: string;
  period: string;
  moon: Moon;
  summary: string;
  results: string[];
}

export interface Employer {
  company: string;
  location: string;
  roles: Role[];
}

export interface ArtPiece extends Picture {
  title: string;
}

export interface ArtGroup {
  id: string;
  label: string;
  pieces: ArtPiece[];
}
