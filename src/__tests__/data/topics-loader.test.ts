import {
  loadTopicsByAudience,
  getCachedTopics,
  clearTopicsCache,
} from "@/data/topics-loader";
import { topics } from "@/data/content-topics";
import type { Audience } from "@/types";

const audiences: Audience[] = ["criancas", "jovens", "adultos"];

beforeEach(() => {
  clearTopicsCache();
});

describe("topics-loader", () => {
  it.each(audiences)("carrega apenas tópicos de %s", async (audience) => {
    const loaded = await loadTopicsByAudience(audience);
    expect(loaded.length).toBeGreaterThan(0);
    expect(loaded.every((topic) => topic.audience === audience)).toBe(true);
  });

  it("o conjunto por audiência coincide com o agregador completo", async () => {
    const all = (await Promise.all(audiences.map(loadTopicsByAudience))).flat();
    expect(all.map((topic) => topic.id).sort()).toEqual(
      topics.map((topic) => topic.id).sort()
    );
  });

  it("reutiliza os tópicos em cache", async () => {
    const first = await loadTopicsByAudience("jovens");
    expect(getCachedTopics("jovens")).toBe(first);
    await expect(loadTopicsByAudience("jovens")).resolves.toBe(first);
  });

  it("partilha pedidos concorrentes da mesma audiência", async () => {
    const [first, second] = await Promise.all([
      loadTopicsByAudience("adultos"),
      loadTopicsByAudience("adultos"),
    ]);
    expect(first).toBe(second);
  });

  it("não tem tópicos em cache antes do primeiro carregamento", () => {
    expect(getCachedTopics("criancas")).toBeUndefined();
  });
});
