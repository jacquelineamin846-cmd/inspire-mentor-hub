import { Mentor, Story } from "../types";

const MENTORS_KEY = "mentor_connect_mentors";
const STORIES_KEY = "mentor_connect_stories";

const INITIAL_MENTORS: Mentor[] = [
  {
    id: "1",
    name: "Alex Rivera",
    role: "Senior Product Designer",
    company: "DesignFlow",
    expertise: ["UI/UX", "Product Strategy", "Figma"],
    bio: "Passionate about building human-centric products and helping junior designers find their path in the industry.",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/c1b1247c-cd60-4e10-97d1-265b595b5475/mentor1-a7bc4c25-1780000509972.webp",
    yearsOfExperience: 8,
    rating: 4.9,
    contactEmail: "alex@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Sarah Chen",
    role: "Engineering Manager",
    company: "TechNexus",
    expertise: ["React", "Team Leadership", "Career Growth"],
    bio: "I love mentoring engineers transitioning into leadership roles. Let's build great things together.",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/c1b1247c-cd60-4e10-97d1-265b595b5475/mentor2-51fbc944-1780000509787.webp",
    yearsOfExperience: 10,
    rating: 5.0,
    contactEmail: "sarah@example.com",
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Dr. Robert Wilson",
    role: "Chief Innovation Officer",
    company: "Global Ventures",
    expertise: ["Entrepreneurship", "Public Speaking", "Strategy"],
    bio: "Mentoring the next generation of founders. I focus on scaling businesses and developing a resilient mindset.",
    imageUrl: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/c1b1247c-cd60-4e10-97d1-265b595b5475/mentor3-528d67ba-1780000510170.webp",
    yearsOfExperience: 25,
    rating: 4.8,
    contactEmail: "robert@example.com",
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_STORIES: Story[] = [
  {
    id: "1",
    author: "Liam M.",
    title: "From Dropout to Senior Dev",
    content: "I felt lost after leaving college, but I found a mentor who believed in me. Consistency was key. Don't give up!",
    likes: 24,
    category: "Career Transition",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    author: "Elena J.",
    title: "Finding My Voice",
    content: "Public speaking used to terrify me. Through mentorship, I learned that vulnerability is a strength, not a weakness.",
    likes: 18,
    category: "Self Growth",
    createdAt: new Date().toISOString(),
  },
];

export const getMentors = (): Mentor[] => {
  const stored = localStorage.getItem(MENTORS_KEY);
  if (!stored) {
    localStorage.setItem(MENTORS_KEY, JSON.stringify(INITIAL_MENTORS));
    return INITIAL_MENTORS;
  }
  return JSON.parse(stored);
};

export const saveMentor = (mentor: Mentor) => {
  const mentors = getMentors();
  localStorage.setItem(MENTORS_KEY, JSON.stringify([mentor, ...mentors]));
};

export const getStories = (): Story[] => {
  const stored = localStorage.getItem(STORIES_KEY);
  if (!stored) {
    localStorage.setItem(STORIES_KEY, JSON.stringify(INITIAL_STORIES));
    return INITIAL_STORIES;
  }
  return JSON.parse(stored);
};

export const saveStory = (story: Story) => {
  const stories = getStories();
  localStorage.setItem(STORIES_KEY, JSON.stringify([story, ...stories]));
};

export const updateStoryLikes = (storyId: string) => {
  const stories = getStories();
  const updated = stories.map((s) =>
    s.id === storyId ? { ...s, likes: s.likes + 1 } : s
  );
  localStorage.setItem(STORIES_KEY, JSON.stringify(updated));
  return updated;
};