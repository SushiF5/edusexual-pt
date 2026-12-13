import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RightsTab from "@/components/RightsTab";
import { I18nProvider } from "@/i18n/context";

function renderRights(audience: "criancas" | "jovens" | "adultos" = "jovens", props = {}) {
  return render(
    <I18nProvider>
      <RightsTab audience={audience} {...props} />
    </I18nProvider>
  );
}

describe("RightsTab — Linhas de Apoio e Direitos", () => {
  beforeEach(() => {
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("mostra os banners de emergência 112 e SNS 24 com links tel:", () => {
    renderRights();
    expect(screen.getByRole("heading", { name: /Linhas & Direitos/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ligar 112/i })).toHaveAttribute("href", "tel:112");
    expect(screen.getByRole("link", { name: /Ligar SNS 24/i })).toHaveAttribute("href", "tel:808242424");
  });

  it("filtra as linhas por audiência (jovens vê SOS Criança e APAV)", () => {
    renderRights("jovens");
    expect(screen.getByText("SOS Criança (IAC)")).toBeInTheDocument();
    expect(screen.getByText(/Linha de Apoio à Vítima \(APAV\)/)).toBeInTheDocument();
    expect(screen.getByText(/Sexualidade em Linha/)).toBeInTheDocument();
  });

  it("crianças não vê linhas de adultos (APAV / Rede ex aequo)", () => {
    renderRights("criancas");
    expect(screen.getByText("SOS Criança (IAC)")).toBeInTheDocument();
    expect(screen.queryByText(/Linha de Apoio à Vítima \(APAV\)/)).not.toBeInTheDocument();
    expect(screen.queryByText(/Rede ex aequo/)).not.toBeInTheDocument();
  });

  it("adultos vê APAV mas não SOS Criança", () => {
    renderRights("adultos");
    expect(screen.getByText(/Linha de Apoio à Vítima \(APAV\)/)).toBeInTheDocument();
    expect(screen.queryByText("SOS Criança (IAC)")).not.toBeInTheDocument();
  });

  it("inclui a linha gratuita Emergência Social 144 em todas as audiências", () => {
    const { container } = renderRights("criancas");
    expect(screen.getByText(/Emergência Social/)).toBeInTheDocument();
    expect(container.querySelector('a[href="tel:144"]')).not.toBeNull();
  });

  it("pesquisa filtra por número e mostra estado vazio acessível", () => {
    renderRights("jovens");
    const search = screen.getByLabelText(/Pesquisar contacto ou direito/i);

    fireEvent.change(search, { target: { value: "116 111" } });
    expect(screen.getByText("SOS Criança (IAC)")).toBeInTheDocument();

    fireEvent.change(search, { target: { value: "zzzznadaencontrado" } });
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status).toHaveTextContent(/Nenhum contacto encontrado/);
    expect(screen.queryByText("SOS Criança (IAC)")).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: "" } });
    expect(screen.getByText("SOS Criança (IAC)")).toBeInTheDocument();
  });

  it("alternar para Direitos no SNS mostra os direitos e marca aria-pressed", () => {
    renderRights("jovens");
    const rightsBtn = screen.getByRole("button", { name: /Direitos no SNS/i });
    expect(screen.getByRole("button", { name: /Linhas de Apoio/i })).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(rightsBtn);

    expect(rightsBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Acesso Gratuito e Universal ao Planeamento Familiar/)).toBeInTheDocument();
    expect(screen.queryByText(/Sexualidade em Linha/)).not.toBeInTheDocument();
  });

  it("alternar para Tira Dúvidas mostra o formulário anónimo", () => {
    renderRights("jovens");
    fireEvent.click(screen.getByRole("button", { name: /Tira Dúvidas/i }));
    expect(screen.getByLabelText(/A tua pergunta/i)).toBeInTheDocument();
  });

  it("guardar favorito chama onBookmark com o contacto", () => {
    const onBookmark = jest.fn();
    renderRights("jovens", { onBookmark, isBookmarked: () => false });

    const [first] = screen.getAllByLabelText(/Guardar nos favoritos/i);
    fireEvent.click(first);

    expect(onBookmark).toHaveBeenCalledWith(
      expect.objectContaining({
        type: "right",
        title: expect.stringContaining("Sexualidade em Linha"),
        tabTarget: "direitos",
      })
    );
  });
});
