import type { StaticImageData } from 'next/image';

export type Profile = {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  photo: StaticImageData;
  about: string;
  mobility: string[];
};

export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  details: string[];
  tags: string[];
};

export type Education = {
  id: string;
  degree: string;
  school: string;
  period: string;
  details?: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  skills: string[];
};

export type Project = {
  id: string;
  name: string;
  period: string;
  details: string[];
  tags: string[];
};

export type Language = {
  name: string;
  level: string;
};

export type Interest = {
  label: string;
  detail?: string;
};
