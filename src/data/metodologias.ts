/**
 * METODOLOGIAS DE ENSINO — livros de cada curso (página /metodologias-de-ensino/ e faixa na home).
 *
 * Fonte: PDFs das capas enviados pela proprietária (16/12/2026; uso no site e montagem das capas
 * numa imagem só autorizados por ela). Os PDFs alternam frente e verso; só as frentes entram aqui.
 * - Kids: 4 livros. Teens: 6 livros ("Teens Part II" na capa).
 * - A série com fotos (7 livros) NÃO diz o curso na capa: tratada como Adults, a CONFIRMAR.
 *   Enquanto `cursoConfirmado` for false, a série só aparece nas prévias (nunca no site oficial).
 * - Cidade de cada livro: o ponto turístico desenhado na capa. As legendas impressas nos livros 5 e 6
 *   do Teens dizem "Statue of Liberty" por engano (mostram Hollywood e um castelo): a proprietária foi avisada.
 *
 * Para trocar uma capa: substitua o arquivo em src/assets/images/metodologias/ mantendo o nome.
 */
import type { ImageMetadata } from 'astro';
import type { Course } from './courses';

const capas = import.meta.glob<{ default: ImageMetadata }>('../assets/images/metodologias/*-*.webp', { eager: true });
const capa = (curso: string, livro: number) => capas[`../assets/images/metodologias/${curso}-${livro}.webp`].default;

/** Ponto turístico de cada capa, na ordem dos livros (o mesmo roteiro nos três cursos). */
const paradas = [
  { cidade: 'San Francisco', lugar: 'Golden Gate Bridge' },
  { cidade: 'Monument Valley', lugar: 'Monument Valley, Utah' },
  { cidade: 'Washington, D.C.', lugar: 'National Mall' },
  { cidade: 'Nova York', lugar: 'Estátua da Liberdade' },
  { cidade: 'Los Angeles', lugar: 'Letreiro de Hollywood' },
  { cidade: 'Orlando', lugar: 'castelo em Orlando' },
  { cidade: 'Nova York', lugar: 'escultura LOVE' },
] as const;

export interface Livro {
  numero: number;
  capa: ImageMetadata;
  cidade: string;
  lugar: string;
}

export interface Colecao {
  curso: Course['id'];
  nome: string;
  publico: string;
  /** false = só nas prévias, até a escola confirmar a que curso a série pertence. */
  cursoConfirmado: boolean;
  livros: Livro[];
}

function livros(curso: string, total: number): Livro[] {
  return Array.from({ length: total }, (_, i) => ({ numero: i + 1, capa: capa(curso, i + 1), ...paradas[i] }));
}

export const colecoes: Colecao[] = [
  { curso: 'kids', nome: 'Kids', publico: 'para crianças', cursoConfirmado: true, livros: livros('kids', 4) },
  { curso: 'teens', nome: 'Teens', publico: 'para adolescentes', cursoConfirmado: true, livros: livros('teens', 6) },
  { curso: 'adults', nome: 'Adults', publico: 'para adultos', cursoConfirmado: false, livros: livros('adults', 7) },
];
