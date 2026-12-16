/**
 * "Por dentro da Loft" — ambientes da escola (seção da home + página /por-dentro-da-loft/).
 *
 * Como ativar uma foto: importe o arquivo de src/assets/images/espaco/ e troque `foto: null` por
 *   foto: { src: salaGeral, alt: 'Sala de aula da Loft com ...' }
 * Só fotos reais da escola. Se aparecerem alunos, é preciso autorização (menores: dos responsáveis).
 *
 * - Prévia: ambientes sem foto aparecem com ícone e nome.
 * - Site oficial: só entra o que tem foto; a seção exige os 4 destaques (ver `mostrarEspaco`).
 * Fotos enviadas pelo responsável em 14 e 15/12/2026, todas em pé (3:4), e aparecem inteiras, sem corte.
 * Nomes dos ambientes: descrevem o que a foto mostra; a proprietária pode trocar.
 */
import type { ImageMetadata } from 'astro';
import type { IconName } from '../components/icons';
import { isProductionSite } from '../config/site';
import leitura from '../assets/images/espaco/cantinho-leitura.webp';
import mesa from '../assets/images/espaco/mesa-de-estudo.webp';
import cozinha from '../assets/images/espaco/cozinha.webp';
import parede from '../assets/images/espaco/parede-awesome.webp';
import sala from '../assets/images/espaco/sala-de-aula.webp';
import estante from '../assets/images/espaco/estante.webp';
import awesome from '../assets/images/espaco/parede-we-do-awesome.webp';
import missao from '../assets/images/espaco/missao-visao-valores.webp';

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
    id: 'aprender',
    titulo: 'Para aprender',
    ambientes: [
      {
        id: 'sala',
        nome: 'Sala de aula',
        icone: 'users',
        foto: {
          src: sala,
          alt: 'Sala de aula da Loft com mesa branca, cadeiras pretas, quadro branco e a bandeira dos Estados Unidos na janela',
        },
      },
      {
        id: 'leitura',
        nome: 'Cantinho de leitura',
        icone: 'book-open',
        foto: {
          src: leitura,
          alt: 'Canto da Loft com estante de livros, poltrona coberta com a bandeira dos Estados Unidos, pufes vermelhos e tapete colorido do alfabeto em inglês',
        },
      },
      {
        id: 'mesa',
        nome: 'Mesa de estudo',
        icone: 'messages-square',
        foto: {
          src: mesa,
          alt: 'Mesa redonda branca com poltronas vermelhas, ao lado de um painel ilustrado com cidades dos Estados Unidos e de uma janela grande',
        },
      },
    ],
  },
  {
    id: 'conviver',
    titulo: 'Para conviver',
    ambientes: [
      {
        id: 'cozinha',
        nome: 'Cozinha',
        icone: 'coffee',
        foto: {
          src: cozinha,
          alt: 'Cozinha da Loft com parede vermelha, cantinho do café, geladeira com adesivos retrô e mesa com cadeiras',
        },
      },
      {
        id: 'estante',
        nome: 'Estante da Loft',
        icone: 'shapes',
        foto: {
          src: estante,
          alt: 'Estante branca com bonés e canecas da Loft English, letreiro "Love", bandeirinhas dos Estados Unidos e câmeras antigas',
        },
      },
    ],
  },
  {
    id: 'jeito-loft',
    titulo: 'Nosso jeito',
    ambientes: [
      {
        id: 'awesome',
        nome: 'We do awesome',
        icone: 'home',
        foto: {
          src: awesome,
          alt: 'Parede branca com a frase "we don’t do average, we do AWESOME"',
        },
      },
      {
        id: 'parede',
        nome: 'Nossa parede',
        icone: 'home',
        foto: {
          src: parede,
          alt: 'Parede vermelha com a frase "We’re awesome, We’re Loft English" e pufes coloridos embaixo',
        },
      },
      {
        id: 'missao',
        nome: 'Missão, visão e valores',
        icone: 'shapes',
        foto: {
          src: missao,
          alt: 'Três quadros na parede com a missão, a visão e os valores da Loft English',
        },
      },
    ],
  },
];

const visivel = (a: Ambiente) => Boolean(a.foto) || !isProductionSite;

/** Grupos da página com todas as fotos. */
export const grupos = todos
  .map((g) => ({ ...g, ambientes: g.ambientes.filter(visivel) }))
  .filter((g) => g.ambientes.length > 0);

/** Os 4 da home, da esquerda para a direita. */
export const destaques = ['leitura', 'mesa', 'cozinha', 'parede']
  .map((id) => grupos.flatMap((g) => g.ambientes).find((a) => a.id === id))
  .filter((a): a is Ambiente => Boolean(a));

/** No site oficial, seção e página só existem com as 4 fotos da home prontas. */
export const mostrarEspaco = destaques.length === 4;

export const espacoTextos = {
  nome: 'Por dentro da Loft',
  titulo: 'Entre e sinta-se em casa.',
  slug: 'por-dentro-da-loft',
};
