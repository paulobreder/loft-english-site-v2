/**
 * Prova social — RECONHECIMENTOS (e o formato antigo de depoimentos, mantido vazio).
 * Depoimentos de alunos agora ficam em ./depoimentos.ts (seção com foto, PT/EN, áudio e vídeo).
 * Ficam vazios até haver material REAL, com fonte verificável e autorização de uso.
 * Cada item só é exibido se `autorizado: true`. Listas vazias = seções ocultas.
 *
 * Nunca escrever depoimentos fictícios nem transformar menção jornalística em prêmio.
 * Ex.: a menção ao Prêmio Destaque Hoje Notícias (dossiê, F05/F06) só entra depois de
 * confirmar o vínculo com a Loft English e a permissão de uso (pendência I05).
 */
export interface Depoimento {
  texto: string;
  nome: string;
  /** Ex.: "Aluna do curso Adults" ou "Mãe de aluno Kids". */
  contexto: string;
  /** Link da publicação/avaliação original, se houver. */
  fonte?: string;
  autorizado: boolean;
}

export interface Reconhecimento {
  titulo: string;
  /** Quem concedeu/publicou. */
  emissor: string;
  ano: string;
  /** Link para a fonte pública. */
  url?: string;
  autorizado: boolean;
}

export const depoimentos: Depoimento[] = [];

export const reconhecimentos: Reconhecimento[] = [];

/**
 * Prêmio Excelência In Foco 2026. Comprovação: foto original do troféu enviada pela Teacher Fabíola (08/12/2026),
 * com a plaquinha "Escola de Idiomas / Loft English". ATENÇÃO: as versões dessas fotos tratadas por IA trocaram o texto
 * da plaquinha (ex.: "Destaque em Liderança"); usar somente as fotos originais.
 */
export const premioExcelencia = {
  nome: 'Prêmio Excelência In Foco 2026',
  ano: '2026',
  categoria: 'Escola de Idiomas',
};
