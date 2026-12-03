import type { FridaySession } from "@/lib/session-types";

export const howDoWeKnow: FridaySession = {
  id: "session-001",
  slug: "how-do-we-know",
  number: "001",
  title: "How do we know?",
  subtitle: "Observation, measurement and evidence",
  summary: "Before we can explain the universe, we need a reliable way to observe it. This first session explores how measurements turn observations into evidence.",
  subject: "Physics",
  subjectGroup: "Science",
  tags: ["Physics", "Scientific method", "Measurement"],
  durationMinutes: 60,
  audienceLevel: "Open to everyone",
  status: "published",
  series: "Starting with science",
  learningOutcomes: [
    "Identify a physical quantity, its numerical value and its unit.",
    "Recognise the seven SI base quantities and units.",
    "Explain the difference between accuracy, precision and uncertainty.",
    "Use a simple measurement to calculate a length."
  ],
  materials: ["Notebook", "Pen or pencil", "Ruler", "Calculator"],
  facilitatorNote: "Start with the table-measurement question. Invite learners to explain why two careful measurements may differ before introducing the vocabulary. Keep the first pass intuitive, then work through the ruler example.",
  blocks: [
    {
      id: "starting-question",
      type: "opening-question",
      title: "Start with a question",
      question: "Two people measure the same table. One records 1.20 metres. The other records 1.203 metres. Which measurement is correct?",
      context: "Don't rush to an answer. Think about the instrument, the person measuring, and what the extra decimal place actually tells us."
    },
    {
      id: "physical-quantities",
      type: "rich-text",
      title: "Physical quantities and units",
      paragraphs: [
        "A physical quantity is a property that can be measured and expressed numerically. Length, mass, time and temperature are examples.",
        "A measurement has two essential parts: a numerical value and a unit. The number 1.20 by itself tells us very little. It could describe metres, seconds, kilograms or something else entirely.",
        "Scientists use the International System of Units, usually called SI, so measurements can be communicated consistently around the world."
      ],
      keyPoints: [
        "Length is measured in metres (m).",
        "Mass is measured in kilograms (kg).",
        "Time is measured in seconds (s).",
        "Weight is a force measured in newtons (N), not kilograms."
      ]
    },
    {
      id: "measurement-quality",
      type: "concept-grid",
      title: "Three ideas that help us trust a measurement",
      items: [
        { title: "Accuracy", description: "How close a measured value is to an accepted or reference value.", symbol: "A" },
        { title: "Precision", description: "How close repeated measurements are to one another.", symbol: "P" },
        { title: "Uncertainty", description: "An estimate of the range within which the measured value may lie.", symbol: "±" }
      ]
    },
    {
      id: "ruler-example",
      type: "worked-example",
      title: "Read the ruler",
      prompt: "A pencil begins at 2.0 cm on a ruler and ends at 14.6 cm. What is its length?",
      steps: [
        { label: "Record the final reading", explanation: "The far end of the pencil is at 14.6 cm." },
        { label: "Record the starting reading", explanation: "The near end is at 2.0 cm, not at zero." },
        { label: "Subtract the readings", explanation: "Length = 14.6 cm − 2.0 cm = 12.6 cm." }
      ],
      result: "The pencil is 12.6 cm long."
    },
    {
      id: "motion-model",
      type: "interactive",
      title: "Experiment with motion",
      tool: "constant-motion",
      description: "Change an object's speed and watch how its position changes over time. The model uses a straight 10-metre track and constant speed.",
      challenge: "Predict how long the object will need to travel 10 metres at 2.5 metres per second. Then run the model and compare."
    },
    {
      id: "measurement-check",
      type: "knowledge-check",
      title: "Check what stayed with you",
      questions: [
        {
          prompt: "A student records a desk as 1.20 m long. What is the physical quantity?",
          options: ["Metre", "Length", "1.20", "Centimetre"],
          correctIndex: 1,
          explanation: "Length is the physical quantity. Metre is the unit, while 1.20 is the numerical value."
        },
        {
          prompt: "Which statement best describes accuracy?",
          options: ["How close repeated readings are to each other", "How close a measurement is to the accepted value", "How many decimal places are recorded", "How quickly an instrument gives a result"],
          correctIndex: 1,
          explanation: "Accuracy describes closeness to an accepted or reference value. Precision describes consistency between repeated readings."
        },
        {
          prompt: "A runner covers 100 m in 20 s. What is the average speed?",
          options: ["0.2 m/s", "5 m/s", "20 m/s", "2,000 m/s"],
          correctIndex: 1,
          explanation: "Average speed = distance ÷ time = 100 m ÷ 20 s = 5 m/s."
        }
      ]
    },
    {
      id: "take-it-further",
      type: "reflection",
      title: "One question to take away",
      prompt: "When two people measure the same object and get slightly different results, does that mean one of them is wrong?",
      followUp: "Think about the measuring instrument, the way it was used, and how much precision the task actually needs."
    }
  ]
};
