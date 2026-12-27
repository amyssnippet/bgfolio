import { publications, type Topic } from "./resume";

export const topicColours: Record<Topic, string> = {
  Nuclear: "#ff8f7a",
  "Energy and materials": "#ffb627",
  Health: "#7fe3a8",
  "AI and computing": "#4fb3ff",
  Quantum: "#b7a2ff",
};

export const topics = Object.keys(topicColours) as Topic[];

export const topicCount = (t: Topic) => publications.filter((p) => p.topic === t).length;
