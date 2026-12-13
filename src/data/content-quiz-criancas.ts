import { QuizQuestion } from "./content-types";

export const quizQuestionsCriancas: QuizQuestion[] = [
  {
    id: "qc1",
    audience: "criancas",
    topic: "Segurança",
    question: "O que deves fazer se alguém te tocar de uma maneira que não gostas?",
    options: ["Ficar calado", "Dizer 'Não' e contar a um adulto de confiança", "Esconder-me", "Fugir para longe"],
    correctAnswer: 1,
    explanation: "O teu corpo é teu! Se algo te deixa desconfortável, deves sempre contar a alguém em quem confies."
  },
  {
    id: "qc2",
    audience: "criancas",
    topic: "Corpo",
    question: "Quem pode tocar nas tuas partes privadas?",
    options: ["Qualquer pessoa", "Só as pessoas que eu quiser", "Apenas adultos de confiança por saúde ou higiene", "Ninguém nunca"],
    correctAnswer: 2,
    explanation: "O teu corpo é privado. Apenas pessoas como médicos ou pais (para higiene/saúde) podem tocar, e sempre com o teu conhecimento."
  },
  {
    id: "qc3",
    audience: "criancas",
    topic: "Segurança",
    question: "O que é um 'segredo mau'?",
    options: ["Uma festa surpresa", "Um segredo que nos deixa tristes ou com medo", "Um brinquedo escondido", "Não existem segredos maus"],
    correctAnswer: 1,
    explanation: "Segredos que nos fazem sentir mal ou desconfortáveis nunca devem ser guardados; devem ser contados a um adulto."
  },
  {
    id: "qc4",
    audience: "criancas",
    topic: "Segurança",
    question: "Se alguém te pede para guardar um segredo que te deixa triste, o que deves fazer?",
    options: ["Guardar o segredo para sempre", "Contar a um adulto de confiança", "Fingir que não ouviu", "Escrever num diário e não contar a ninguém"],
    correctAnswer: 1,
    explanation: "Segredos que te deixam triste ou com medo devem ser sempre partilhados com um adulto de confiança — não és tu quem tens de guardar esse segredo."
  },
  {
    id: "qc5",
    audience: "criancas",
    topic: "Família",
    question: "As famílias podem ser diferentes?",
    options: ["Não, todas são iguais", "Sim, há famílias de muitos tipos e todas são especiais", "Só há um tipo de família", "As famílias diferentes não são normais"],
    correctAnswer: 1,
    explanation: "As famílias podem ter dois pais, duas mães, um só progenitor, avós, etc. Todas as famílias são válidas e especiais."
  },
  {
    id: "qc6",
    audience: "criancas",
    topic: "Amizade",
    question: "O que faz um bom amigo?",
    options: ["Mandar em ti", "Respeitar os teus sentimentos e ouvir-te", "Rir-se de ti", "Dizer que não podes brincar com outros"],
    correctAnswer: 1,
    explanation: "Um bom amigo respeita-te, ouve-te e faz-te sentir bem. Não te manda nem te proíbe de ter outros amigos."
  }
];

export default quizQuestionsCriancas;