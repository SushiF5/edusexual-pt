import { QuizQuestion } from "./content-types";

export const quizQuestionsAdultos: QuizQuestion[] = [
  {
    id: "qa1",
    audience: "adultos",
    topic: "Educação",
    question: "A partir de que idade se deve começar a falar sobre limites e consentimento?",
    options: ["Só na adolescência", "Desde que a criança começa a interagir socialmente", "Aos 18 anos", "Nunca"],
    correctAnswer: 1,
    explanation: "Conceitos de limites corporais e consentimento podem e devem ser ensinados desde a infância, adaptando a linguagem."
  },
  {
    id: "qa2",
    audience: "adultos",
    topic: "Proteção",
    question: "O que é o 'grooming' online?",
    options: ["Um tipo de jogo online", "O processo de ganhar a confiança de uma criança para abusar dela", "Aprender a usar redes sociais", "Um erro de software"],
    correctAnswer: 1,
    explanation: "Grooming é quando um adulto cria uma relação de confiança com uma criança online para a manipular e abusar dela."
  },
  {
    id: "qa3",
    audience: "adultos",
    topic: "Educação",
    question: "A que idade se deve começar a usar nomes anatómicos corretos com as crianças?",
    options: ["Só na adolescência", "Assim que a criança começa a falar", "Aos 10 anos", "Nunca é preciso"],
    correctAnswer: 1,
    explanation: "Usar os nomes corretos (vulva, pénis, etc.) desde cedo retira o estigma e dá à criança ferramentas para se proteger e comunicar."
  },
  {
    id: "qa4",
    audience: "adultos",
    topic: "Educação",
    question: "A educação sexual é obrigatória nas escolas portuguesas?",
    options: ["Não, é opcional", "Sim, é obrigatória por lei", "Só no ensino secundário", "Depende do diretor da escola"],
    correctAnswer: 1,
    explanation: "A Lei n.º 60/2013 torna a educação sexual obrigatória em todas as escolas do ensino básico e secundário em Portugal."
  },
  {
    id: "qa5",
    audience: "adultos",
    topic: "Proteção",
    question: "Se suspeitar de abuso sexual de uma criança, quem devo contactar?",
    options: ["Ninguém, não é da minha conta", "A polícia (PSP/GNR) ou a Comissão de Proteção de Crianças", "O padre da paróquia", "Esperar que a criança fale sozinha"],
    correctAnswer: 1,
    explanation: "Deves contactar as autoridades (PSP, GNR), a CPCJ ou a APAV (800 200 2200). Não esperes — a proteção da criança é prioritária."
  }
];

export default quizQuestionsAdultos;