/**
 * "Por dentro da Loft" — ambientes da escola (seção da home + página /por-dentro-da-loft/).
 *
 * Como ativar uma foto: importe o arquivo de src/assets/images/espaco/ e troque `foto: null` por
 *   foto: { src: salaGeral, alt: 'Sala de aula da Loft com ...' }
 * Só fotos reais da escola. Se aparecerem alunos, é preciso autorização (menores: dos responsáveis).
 *
 * - Prévia: ambientes sem foto aparecem com ícone e nome.
 * - Site oficial: só entra o que tem foto; a seção exige os 4 destaques (ver `mostrarEspaco`).
 * Sala, cozinha e mesas: citadas pelo responsável (14/12/2026). Recepção e fachada: a confirmar.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/icons';
import { isProductionSite } from '../config/site';

export interface Ambiente {
  id: string;
  nome: string;
  icone: IconName;
  foto: { src: ImageMetadata; alt: string } | null;
  /** object-position do recorte (padrão: centro). */
  posicao?: string;
}

export interface GrupoAmbientes {
  id: string;
  titulo: string;
  ambientes: Ambiente[];
}

const todos: GrupoAmbientes[] = [
  {
    id: 'salas',
    titulo: 'Salas de aula',
    ambientes: [
      { id: 'sala', nome: 'Sala de aula', icone: 'messages-square', foto: null },
      { id: 'quadro', nome: 'Quadro e mural', icone: 'shapes', foto: null },
      { id: 'sala-em-uso', nome: 'Sala em uso', icone: 'users', foto: null },
    ],
  },
  {
    id: 'cozinha-e-mesas',
    titulo: 'Cozinha e mesas',
    ambientes: [
      { id: 'cozinha', nome: 'Cozinha', icone: 'coffee', foto: null },
      { id: 'mesas', nome: 'Mesas de estudo', icone: 'book-open', foto: null },
    ],
  },
  {
    id: 'recepcao-e-fachada',
    titulo: 'Recepção e fachada',
    ambientes: [
      { id: 'recepcao', nome: 'Recepção', icone: 'home', foto: null },
      { id: 'fachada', nome: 'Fachada', icone: 'map-pin', foto: null },
    ],
  },
];

const visivel = (a: Ambiente) => Boolean(a.foto) || !isProductionSite;

/** Grupos da página com todas as fotos. */
export const grupos = todos
  .map((g) => ({ ...g, ambientes: g.ambientes.filter(visivel) }))
  .filter((g) => g.ambientes.length > 0);

/** Os 4 da home, na ordem do mural: grande, larga, menor, menor. */
export const destaques = ['sala', 'mesas', 'cozinha', 'recepcao']
  .map((id) => grupos.flatMap((g) => g.ambientes).find((a) => a.id === id))
  .filter((a): a is Ambiente => Boolean(a));

/** No site oficial, seção e página só existem com as 4 fotos da home prontas. */
export const mostrarEspaco = destaques.length === 4;

export const espacoTextos = {
  nome: 'Por dentro da Loft',
  titulo: 'Entre e sinta-se em casa.',
  slug: 'por-dentro-da-loft',
};
