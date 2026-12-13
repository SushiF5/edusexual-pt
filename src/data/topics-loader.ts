import type { Topic } from "./content-types";
import type { Audience } from "@/types";

// Carrega apenas o módulo da audiência ativa. Os resultados e os pedidos em
// curso são partilhados para evitar downloads duplicados ao mudar de perfil.
const cache = new Map<Audience, Topic[]>();
const inflight = new Map<Audience, Promise<Topic[]>>();

export function getCachedTopics(audience: Audience): Topic[] | undefined {
  return cache.get(audience);
}

export function clearTopicsCache(): void {
  cache.clear();
  inflight.clear();
}

export function loadTopicsByAudience(audience: Audience): Promise<Topic[]> {
  const cached = cache.get(audience);
  if (cached) return Promise.resolve(cached);

  const pending = inflight.get(audience);
  if (pending) return pending;

  const promise = (async (): Promise<Topic[]> => {
    switch (audience) {
      case "criancas":
        return (await import("./content-topics-criancas")).topicsCriancas;
      case "jovens":
        return (await import("./content-topics-jovens")).topicsJovens;
      case "adultos":
        return (await import("./content-topics-adultos")).topicsAdultos;
    }
  })().then(
    (loadedTopics) => {
      cache.set(audience, loadedTopics);
      inflight.delete(audience);
      return loadedTopics;
    },
    (error) => {
      inflight.delete(audience);
      throw error;
    }
  );

  inflight.set(audience, promise);
  return promise;
}
