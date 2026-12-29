import { QuizQuestion } from "./content-types";
import { quizQuestionsCriancas } from "./content-quiz-criancas";
import { quizQuestionsJovens } from "./content-quiz-jovens";
import { quizQuestionsAdultos } from "./content-quiz-adultos";

export const quizQuestions: QuizQuestion[] = [
  ...quizQuestionsCriancas,
  ...quizQuestionsJovens,
  ...quizQuestionsAdultos,
];
