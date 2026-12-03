export type AudienceLevel = "Open to everyone" | "Beginner" | "Intermediate" | "Advanced";

export type LearningBlock =
  | {
      id: string;
      type: "opening-question";
      title: string;
      question: string;
      context?: string;
    }
  | {
      id: string;
      type: "rich-text";
      title: string;
      paragraphs: string[];
      keyPoints?: string[];
    }
  | {
      id: string;
      type: "concept-grid";
      title: string;
      items: Array<{ title: string; description: string; symbol?: string }>;
    }
  | {
      id: string;
      type: "worked-example";
      title: string;
      prompt: string;
      steps: Array<{ label: string; explanation: string }>;
      result: string;
    }
  | {
      id: string;
      type: "interactive";
      title: string;
      tool: "constant-motion";
      description: string;
      challenge: string;
    }
  | {
      id: string;
      type: "knowledge-check";
      title: string;
      questions: Array<{
        prompt: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    }
  | {
      id: string;
      type: "reflection";
      title: string;
      prompt: string;
      followUp?: string;
    };

export interface FridaySession {
  id: string;
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  subject: string;
  subjectGroup: string;
  tags: string[];
  durationMinutes: number;
  audienceLevel: AudienceLevel;
  status: "draft" | "scheduled" | "published" | "archived";
  scheduledFor?: string;
  series?: string;
  learningOutcomes: string[];
  materials: string[];
  facilitatorNote: string;
  blocks: LearningBlock[];
}

export interface TopicArea {
  name: string;
  description: string;
  examples: string[];
  tone: "science" | "space" | "technology" | "ideas" | "everyday";
}
