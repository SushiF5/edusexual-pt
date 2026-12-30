import { normalizeForSearch } from "@/lib/text";

describe("normalizeForSearch", () => {
  it("lowercases and removes Portuguese diacritics", () => {
    expect(normalizeForSearch("Pílula de Emergência")).toBe("pilula de emergencia");
    expect(normalizeForSearch("Contraceção & Sífilis")).toBe("contracecao & sifilis");
    expect(normalizeForSearch("Clitóris / Útero / Menstruação")).toBe("clitoris / utero / menstruacao");
  });

  it("keeps plain ASCII strings intact", () => {
    expect(normalizeForSearch("HIV PEP 72h")).toBe("hiv pep 72h");
    expect(normalizeForSearch("")).toBe("");
  });
});
