/**
 * Carrossel "O que faz a Loft ser a Loft" (inspirado no bloco de valores da Overlake).
 * Valores aprovados pelo responsável do projeto em 20/11/2026 para a prévia v2;
 * a proprietária deve confirmar que se reconhece neles antes da versão oficial.
 *
 * IMAGENS em src/assets/images/valores/ (enviadas pelo responsável em 20/11/2026).
 * Sem o rótulo "imagem ilustrativa" (pedido do responsável, 20/11/2026). Foto real autorizada pode substituí-la trocando só o import.
 */
import type { ImageMetadata } from 'astro';
// Fotos de alunos da Loft; situação de cada uma em 06_CONTEUDOS_PLANEJADOS/MANIFESTO-DE-ASSETS.md.
// 1 e 2: enviadas em 14/12/2026, tratadas com IA pelo responsável. Na 2, a vista da janela e a bandeira foram criadas na edição.
import confianca from '../../assets/images/valores/confianca-foto-loft.webp';
import curiosidade from '../../assets/images/valores/curiosidade-foto-loft.webp';
import acolhimento from '../../assets/images/valores/acolhimento-foto-loft.webp';
import alegria from '../../assets/images/valores/alegria.jpg'; // ampliada 2x com realce local (Core Image), 21/11/2026

export interface Valor {
  id: string;
  titulo: string;
  /** Palavra em inglês exibida como apoio. */
  ingles: string;
  texto: string;
  img: ImageMetadata;
  alt: string;
  /** object-position da imagem. */
  pos?: string;
}

export const valoresIntro = {
  rotulo: 'O que faz a Loft ser a Loft:',
  frase: 'O inglês sai do livro, vira conversa e abre o mundo.',
};

export const valores: Valor[] = [
  {
    id: 'confianca',
    titulo: 'Confiança',
    ingles: 'Confidence',
    texto: 'Errar faz parte. Aqui você pratica até ganhar coragem de falar.',
    img: confianca,
    alt: 'Cinco alunos sorriem com bonés vermelhos da Loft English diante da parede vermelha da escola',
  },
  {
    id: 'curiosidade',
    titulo: 'Curiosidade',
    ingles: 'Curiosity',
    texto: 'Perguntas, músicas, filmes e jogos também ensinam inglês.',
    img: curiosidade,
    alt: 'Quatro alunos sorriem em volta de uma mesa redonda com cadernos, ao lado de uma árvore de Natal',
    pos: '45% 50%',
  },
  {
    id: 'acolhimento',
    titulo: 'Acolhimento',
    ingles: 'Care',
    texto: 'Cada aluno no seu ritmo, de Kids a Adults.',
    img: acolhimento,
    alt: 'Três alunos sorriem segurando uma moldura listrada com a bandeira dos Estados Unidos e o logo da Loft English',
    pos: '50% 40%',
  },
  {
    id: 'alegria',
    titulo: 'Alegria de aprender',
    ingles: 'Fun',
    texto: 'Jogos e atividades que levam o inglês para o dia a dia.',
    img: alegria,
    alt: 'Menino de camisa polo vermelha sorri para a câmera durante uma atividade de pintura em sala',
    pos: '50% 32%',
  },
];
