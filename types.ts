export interface Course {
  id: string;
  title: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  description: string;
  outcome: string;
  image: string;
  category: string;
  technologies: string[];
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
}

export interface Mentor {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  bio: string;
}
