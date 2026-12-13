import type { Topic } from "./content-types";
import { topicsCriancas } from "./content-topics-criancas";
import { topicsJovens } from "./content-topics-jovens";
import { topicsAdultos } from "./content-topics-adultos";

// Agregador completo para pesquisa global, testes e verificações de integridade.
// Os componentes que só precisam de uma audiência devem usar topics-loader.ts
// para manter o carregamento por audiência e o code-splitting.
export const topics: Topic[] = [...topicsCriancas, ...topicsJovens, ...topicsAdultos];

export { topicsCriancas } from "./content-topics-criancas";
export { topicsJovens } from "./content-topics-jovens";
export { topicsAdultos } from "./content-topics-adultos";
