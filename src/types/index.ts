export interface Mentor {
  id: string;
  name: string;
  role: string;
  company: string;
  expertise: string[];
  bio: string;
  imageUrl: string;
  yearsOfExperience: number;
  rating: number;
  contactEmail: string;
  createdAt: string;
}

export interface Story {
  id: string;
  author: string;
  title: string;
  content: string;
  likes: number;
  category: string;
  createdAt: string;
}