import type { TopicArea } from "@/lib/session-types";

export const topicAreas: TopicArea[] = [
  {
    name: "Science and the natural world",
    description: "Understand the rules, patterns and systems behind everyday phenomena.",
    examples: ["Physics", "Biology", "Chemistry", "Earth science"],
    tone: "science"
  },
  {
    name: "Astronomy and space",
    description: "Explore the Moon, stars, planets, galaxies and the scale of the universe.",
    examples: ["The Solar System", "Stars", "Black holes", "Cosmology"],
    tone: "space"
  },
  {
    name: "Computing and technology",
    description: "See how the digital systems around us actually work.",
    examples: ["Programming", "Artificial intelligence", "The internet", "Cybersecurity"],
    tone: "technology"
  },
  {
    name: "Mathematics and reasoning",
    description: "Build the tools for clearer thinking, better questions and sound conclusions.",
    examples: ["Logic", "Statistics", "Probability", "Critical thinking"],
    tone: "ideas"
  },
  {
    name: "People, ideas and everyday life",
    description: "Useful knowledge for understanding people, society and daily decisions.",
    examples: ["History", "Philosophy", "Media literacy", "Practical skills"],
    tone: "everyday"
  }
];
