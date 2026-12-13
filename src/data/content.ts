// Re-export all content types and base aggregators.
// Para carregar tópicos por audiência sem importar o agregador completo,
// usa topics-loader.ts.

export type { Topic, Article, QuizQuestion, FAQEntry, Guide } from "./content-types";

// Aggregators for backward compatibility (imports all audiences together)
export { topics } from "./content-topics";
export { quizQuestions } from "./content-quiz";
export { frequentlyAskedQuestions } from "./content-faq";
export { guides } from "./content-guides";

// Individual audience exports (for components that need specific audience data)
// Note: These are used by the lazy loaders internally
export { topicsCriancas, topicsJovens, topicsAdultos } from "./content-topics";