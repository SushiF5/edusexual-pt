// Re-export all content types and base aggregators
// Note: For lazy loading by audience, use the dedicated loaders:
// - topics-loader.ts for topics
// - quiz-loader.ts for quizzes
// - faq-loader.ts for FAQs

export type { Topic, Article, QuizQuestion, FAQEntry, Guide } from "./content-types";

// Aggregators for backward compatibility (imports all audiences together)
export { topics } from "./content-topics";
export { quizQuestions } from "./content-quiz";
export { frequentlyAskedQuestions } from "./content-faq";
export { guides } from "./content-guides";

// Individual audience exports (for components that need specific audience data)
// Note: These are used by the lazy loaders internally
export { topicsCriancas, topicsJovens, topicsAdultos } from "./content-topics";