import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import QuizTab from "@/components/QuizTab";

jest.mock("@/i18n/context", () => ({
  useI18n: () => ({
    t: {
      questionOf: "Pergunta",
      points: "Pontos",
      next: "Seguinte",
      seeResult: "Ver Resultado",
      quizFinished: "Terminado!",
      quizPerfect: "Perfeito!",
      quizGood: "Bom!",
      quizTryAgain: "Tenta de novo",
      tryAgain: "Tentar",
      noQuizQuestions: "Sem perguntas",
      exploreTopics: "Explorar",
      startQuiz: "Começar Quiz",
      quizReviewTitle: "Revisão",
      quizReviewIntro: "Revisão intro",
      quizYourAnswer: "Tua resposta",
      quizCorrectAnswerLabel: "Correta",
      quizNotAnswered: "Sem resposta",
      quizReviewOnlyWrong: "Apenas erradas",
      quizFeedbackCorrect: "Correta!",
      quizFeedbackIncorrect: "Incorreta.",
      quizShareResult: "Partilhar resultado",
      quizResultCopied: "Resultado copiado!",
    },
  }),
}));

jest.mock("@/data/content", () => ({
  quizQuestions: [
    {
      id: "q1",
      question: "Pergunta 1?",
      options: ["Resposta A", "Resposta B", "Resposta C"],
      correctAnswer: 0,
      explanation: "A é a correta",
      topic: "geral",
      audience: "jovens",
    },
    {
      id: "q2",
      question: "Pergunta 2?",
      options: ["Opção X", "Opção Y", "Opção Z"],
      correctAnswer: 1,
      explanation: "Y é a correta",
      topic: "geral",
      audience: "jovens",
    },
  ],
}));

describe("QuizTab", () => {
  beforeEach(() => {
    localStorage.clear();
    jest.spyOn(console, "warn").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("renders quiz question", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
  });

  it("shows no questions message when no questions for audience", () => {
    render(<QuizTab audience="criancas" />);
    expect(screen.getByText("Sem perguntas")).toBeInTheDocument();
  });

  it("selects an answer and highlights correct/incorrect", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    expect(screen.getByText("A é a correta")).toBeInTheDocument();
  });

  it("enables next button after selecting answer", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    const nextBtn = screen.getByText("Seguinte");
    expect(nextBtn).not.toBeDisabled();
  });

  it("navigates to next question", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    expect(screen.getByText("Pergunta 2?")).toBeInTheDocument();
  });

  it("shows see result button on last question", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    expect(screen.getByText("Ver Resultado")).toBeInTheDocument();
  });

  it("shows results screen with score after quiz completion", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("Terminado!")).toBeInTheDocument();
    expect(screen.getByText("Perfeito!")).toBeInTheDocument();
  });

  it("shows quizGood for partial score", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("Bom!")).toBeInTheDocument();
  });

  it("restarts quiz via try again", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    fireEvent.click(screen.getByText("Tentar"));
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
  });

  it("shows quizTryAgain for failing score", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção X"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("Tenta de novo")).toBeInTheDocument();
  });

  it("shows quizGood for exactly half score", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("Bom!")).toBeInTheDocument();
  });

  it("renders progress bar with correct aria attributes", () => {
    render(<QuizTab audience="jovens" />);
    const progress = screen.getByRole("progressbar");
    expect(progress).toHaveAttribute("aria-valuenow", "1");
    expect(progress).toHaveAttribute("aria-valuemin", "1");
    expect(progress).toHaveAttribute("aria-valuemax", "2");
    expect(progress).toHaveAttribute("aria-label", "Pergunta 1 de 2");
  });

  it("updates progress bar aria attributes on next question", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    const progress = screen.getByRole("progressbar");
    expect(progress).toHaveAttribute("aria-valuenow", "2");
  });

  it("renders points counter", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText(/Pontos: 0/)).toBeInTheDocument();
  });

  it("increments points on correct answer", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    expect(screen.getByText(/Pontos: 1/)).toBeInTheDocument();
  });

  it("does not change score on incorrect answer", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    expect(screen.getByText(/Pontos: 0/)).toBeInTheDocument();
  });

  it("disables answer buttons after selecting one", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    expect(screen.getByText("Resposta A").closest("button")).toBeDisabled();
    expect(screen.getByText("Resposta B").closest("button")).toBeDisabled();
  });

  it("ignores clicks on answers after explanation shown", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Resposta B"));
    expect(screen.getByText(/Pontos: 1/)).toBeInTheDocument();
  });

  it("renders question counter", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText(/Pergunta 1 \/ 2/)).toBeInTheDocument();
  });

  it("shows option letters in aria-label", () => {
    render(<QuizTab audience="jovens" />);
    const btn = screen.getByLabelText(/A\) Resposta A/);
    expect(btn).toBeInTheDocument();
  });

  it("shows correct answer marker after selecting wrong answer", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    expect(screen.getByLabelText(/A\) Resposta A - Resposta correta/)).toBeInTheDocument();
    expect(screen.getByLabelText(/B\) Resposta B - Resposta incorreta/)).toBeInTheDocument();
  });

  it("persists quiz state to localStorage after answering", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    // Now currentQuestion === 1, which triggers saveState
    const saved = localStorage.getItem("edusexual-quiz-jovens");
    expect(saved).not.toBeNull();
    const parsed = JSON.parse(saved!);
    expect(parsed.currentQuestion).toBe(1);
    expect(parsed.score).toBe(1);
  });

  it("clears localStorage when quiz finishes", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(localStorage.getItem("edusexual-quiz-jovens")).toBeNull();
  });

  it("restores saved quiz state from localStorage", () => {
    localStorage.setItem(
      "edusexual-quiz-jovens",
      JSON.stringify({ currentQuestion: 1, score: 1, showResult: false })
    );
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Pergunta 2?")).toBeInTheDocument();
    expect(screen.getByText(/Pontos: 1/)).toBeInTheDocument();
  });

  it("starts fresh when saved state is invalid (no currentQuestion)", () => {
    localStorage.setItem(
      "edusexual-quiz-jovens",
      JSON.stringify({ invalid: true })
    );
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
  });

  it("starts fresh when saved state JSON is corrupt", () => {
    localStorage.setItem("edusexual-quiz-jovens", "{not valid json");
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
  });

  it("starts fresh when saved question index is out of bounds", () => {
    localStorage.setItem(
      "edusexual-quiz-jovens",
      JSON.stringify({ currentQuestion: 99, score: 5, showResult: false })
    );
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Pergunta 1?")).toBeInTheDocument();
  });

  it("clears state on result screen reset", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    fireEvent.click(screen.getByText("Tentar"));
    expect(localStorage.getItem("edusexual-quiz-jovens")).toBeNull();
  });

  it("renders all 3 options for first question", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("Resposta A")).toBeInTheDocument();
    expect(screen.getByText("Resposta B")).toBeInTheDocument();
    expect(screen.getByText("Resposta C")).toBeInTheDocument();
  });

  it("renders the quiz explanation after answering", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    expect(screen.getByText("A é a correta")).toBeInTheDocument();
  });

  it("announces answer feedback via aria-live region (correct)", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    const feedback = screen.getByRole("status");
    expect(feedback).toHaveAttribute("aria-live", "polite");
    expect(feedback).toHaveAttribute("aria-atomic", "true");
    expect(screen.getByText("Correta!")).toBeInTheDocument();
  });

  it("announces answer feedback via aria-live region (incorrect)", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    const feedback = screen.getByRole("status");
    expect(feedback).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("Incorreta.")).toBeInTheDocument();
  });

  it("shows a review section after finishing the quiz", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("Revisão")).toBeInTheDocument();
    expect(screen.getAllByText(/Tua resposta:/)).toHaveLength(2);
  });

  it("review flags the wrong answer and shows the correct one", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção X"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText(/Tua resposta: Resposta B/)).toBeInTheDocument();
    expect(screen.getByText(/Correta: Opção Y/)).toBeInTheDocument();
  });

  it("review filter hides correct answers when toggled", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção X"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText(/Tua resposta: Resposta A/)).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText("Apenas erradas"));
    expect(screen.queryByText(/Tua resposta: Resposta A/)).not.toBeInTheDocument();
    expect(screen.getByText(/Tua resposta: Opção X/)).toBeInTheDocument();
  });

  it("copies the result to the clipboard via share button", async () => {
    const writeText = jest.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    });
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    fireEvent.click(screen.getByText("Partilhar resultado"));
    expect(await screen.findByText("Resultado copiado!")).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(
      expect.stringMatching(/Terminado! 2\/2 — EduSexual PT/)
    );
  });

  it("falls back to execCommand when clipboard API is unavailable", () => {
    Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined });
    const execCommand = jest.fn(() => true);
    Object.defineProperty(document, "execCommand", {
      configurable: true,
      value: execCommand,
    });
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta A"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    fireEvent.click(screen.getByText("Partilhar resultado"));
    expect(execCommand).toHaveBeenCalledWith("copy");
    expect(screen.getByText("Resultado copiado!")).toBeInTheDocument();
  });

  it("shows the question topic badge", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.getByText("geral")).toBeInTheDocument();
  });

  it("hides topic filter pills when audience has only one topic", () => {
    render(<QuizTab audience="jovens" />);
    expect(screen.queryByRole("group", { name: /filtrar perguntas por tema/i })).not.toBeInTheDocument();
  });

  it("shows accuracy percentage on the results screen", () => {
    render(<QuizTab audience="jovens" />);
    fireEvent.click(screen.getByText("Resposta B"));
    fireEvent.click(screen.getByText("Seguinte"));
    fireEvent.click(screen.getByText("Opção Y"));
    fireEvent.click(screen.getByText("Ver Resultado"));
    expect(screen.getByText("50% de acerto")).toBeInTheDocument();
  });

  describe("multi-topic filtering", () => {
    const originalQuestions: unknown[] = [];

    beforeEach(() => {
      const contentMock = jest.requireMock("@/data/content") as { quizQuestions: unknown[] };
      originalQuestions.length = 0;
      originalQuestions.push(...contentMock.quizQuestions);
      contentMock.quizQuestions.push({
        id: "q3",
        question: "Pergunta sobre IST?",
        options: ["Sim", "Não"],
        correctAnswer: 0,
        explanation: "Explicação IST",
        topic: "IST",
        audience: "jovens",
      });
    });

    afterEach(() => {
      const contentMock = jest.requireMock("@/data/content") as { quizQuestions: unknown[] };
      contentMock.quizQuestions.length = 0;
      contentMock.quizQuestions.push(...originalQuestions);
    });

    it("renders topic filter pills when audience has multiple topics", () => {
      render(<QuizTab audience="jovens" />);
      const group = screen.getByRole("group", { name: /filtrar perguntas por tema/i });
      expect(group).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Todos (3)" })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("button", { name: "geral (2)" })).toHaveAttribute("aria-pressed", "false");
      expect(screen.getByRole("button", { name: "IST (1)" })).toHaveAttribute("aria-pressed", "false");
    });

    it("filters questions and resets progress when selecting a topic pill", () => {
      render(<QuizTab audience="jovens" />);
      fireEvent.click(screen.getByText("Resposta A"));
      expect(screen.getByText(/Pontos: 1/)).toBeInTheDocument();

      fireEvent.click(screen.getByRole("button", { name: "IST (1)" }));
      expect(screen.getByRole("button", { name: "IST (1)" })).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByText("Pergunta sobre IST?")).toBeInTheDocument();
      expect(screen.getByText(/Pergunta 1 \/ 1/)).toBeInTheDocument();
      expect(screen.getByText(/Pontos: 0/)).toBeInTheDocument();
    });
  });
});
