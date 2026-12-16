/**
 * LOFT ENGLISH — CONFIGURAÇÃO CENTRAL DE DADOS INSTITUCIONAIS
 * ------------------------------------------------------------------
 * Este é o ÚNICO lugar onde contatos e dados operacionais são definidos.
 *
 * Regra: `null` = dado ainda NÃO confirmado pela proprietária.
 * Campos `null` são ocultados automaticamente em todo o site
 * (páginas, rodapé, dados estruturados). Nunca preencha por suposição.
 *
 * Origem: 06_CONTEUDOS_PLANEJADOS/DADOS-OPERACIONAIS-A-CONFIRMAR.json
 * e 01_DOSSIE_PESQUISA/BRIEFING-MESTRE.md (consulta 16/11/2026).
 */

export interface ContactConfig {
  /** WhatsApp comercial em formato E.164 só com dígitos, ex.: "5527999999999". PENDENTE. */
  whatsappE164: string | null;
  /** Telefone para exibição, ex.: "(27) 9999-9999". PENDENTE. */
  phoneDisplay: string | null;
  /** E-mail de atendimento. PENDENTE. */
  email: string | null;
  /** Endereço (rua, número e bairro). Fonte: ficha no Google Maps; falta a confirmação da escola (ver flags.addressConfirmed). */
  addressLine: string | null;
  /** CEP. Mesma fonte do endereço. */
  zip: string | null;
  /** Link da ficha da escola no Google Maps. */
  mapsUrl: string | null;
  /** Horário de atendimento em texto livre. PENDENTE. */
  businessHours: string | null;
  /** Instagram oficial — CONFIRMADO. */
  instagramUrl: string;
  instagramHandle: string;
}

export const site = {
  name: 'Loft English',
  /** Slogan observado na marca original. */
  slogan: 'opening the world for you',
  city: 'São Gabriel da Palha',
  state: 'ES',
  stateName: 'Espírito Santo',
  country: 'BR',
  locale: 'pt-BR',
  /** Ano de início — CONFIRMADO pela proprietária (mensagens de 08/12/2026). Preferir "desde 2014" a "há X anos". */
  foundingYear: 2014,
  /** Região do atendimento presencial — CONFIRMADO (08/12/2026). */
  presentialArea: 'São Gabriel da Palha e região Norte do Espírito Santo',
  /** Nome da metodologia exclusiva — CONFIRMADO (08/12/2026). */
  methodName: 'Loft English Express',
  /** Assinatura institucional da escola (frase da proprietária). */
  signature: "Let's Practice! Let's Be Awesome!",
} as const;

export const contact: ContactConfig = {
  // WhatsApp e telefone: informados pelo responsável em 16/12/2026 ("+55 27 99900-5352"; pode mudar).
  whatsappE164: '5527999005352',
  phoneDisplay: '(27) 99900-5352',
  email: null,
  // Ficha "Loft English" no Google Maps, consultada em 14/12/2026 (grafada lá como "R. Sen. Atílio Vivaqua").
  // O cadastro de empresas traz outro número (116): confirmar com a escola antes do site oficial.
  addressLine: 'Rua Senador Atílio Vivacqua, 88, Santa Rita',
  zip: '29780-000',
  mapsUrl: 'https://www.google.com/maps?cid=3689025719141826687',
  businessHours: null,
  instagramUrl: 'https://www.instagram.com/loftenglishsg/',
  instagramHandle: '@loftenglishsg',
};

/**
 * Sinalizadores de publicação.
 * privacyReviewed: mude para `true` somente depois que a escola revisar
 * o aviso de privacidade (com a hospedagem já definida). Enquanto `false`,
 * a página /privacidade/ fica com noindex e fora do sitemap.
 */
export const flags = {
  privacyReviewed: false,
  /** Mude para `true` quando a escola confirmar o endereço. Enquanto `false`, ele só aparece nas prévias. */
  addressConfirmed: false,
} as const;

/**
 * LIBERAÇÃO DE FOTOGRAFIAS — seção "Vida na Loft" (home).
 * As fotos de 05_FOTOS_ESCOLA_PENDENTES_LIBERACAO/ são reconstruções por IA
 * de prints do Instagram e mostram MENORES DE IDADE.
 *
 * A seção só entra na versão publicada quando os TRÊS itens forem `true`.
 * Enquanto isso, ela aparece apenas em `npm run dev:previa-fotos` (máquina local),
 * e a build pública nem sequer lê os arquivos pendentes.
 * Passo a passo de liberação: docs/STATUS.md › "Vida na Loft".
 */
export const mediaRelease = {
  /** Liberado em 17/11/2026 — confirmação das 3 autorizações pelo responsável do projeto (registro em docs/STATUS.md). */
  vidaNaLoft: {
    /** Estudantes retratados e seus responsáveis legais autorizaram a publicação no site. */
    studentsAndGuardiansAuthorized: true,
    /** A escola aprovou o uso destas fotografias. */
    schoolApproved: true,
    /** Pessoas e ambiente foram conferidos com os registros originais (fidelidade da reconstrução). */
    fidelityChecked: true,
  },
};

export const isVidaNaLoftReleased = Object.values(mediaRelease.vidaNaLoft).every((ok) => ok === true);

/**
 * Vídeo da turma em "Sobre a Loft English" (public/media/video/loft-experiencia-alunos.mp4).
 * Liberado para a PRÉVIA de avaliação (21/11/2026). A publicação OFICIAL depende da autorização de
 * uso de imagem dos alunos pela escola: enquanto `oficialAutorizado` for false, o site oficial mostra
 * uma foto já liberada no lugar e o MP4 é removido de dist/ (ver astro.config.mjs).
 */
export const videoSobreALoft = {
  previaAutorizada: true,
  oficialAutorizado: false,
};

/**
 * FORMAS DE ESTUDAR (Presencial / Online) — seção com alternância na home.
 * Só aparece quando ao menos uma modalidade for confirmada (`confirmado: true`).
 * Descreva apenas o que a escola confirmar (para quais públicos, como funciona).
 */
export const modalidades = {
  presencial: {
    /** CONFIRMADO pela proprietária em 08/12/2026. */
    confirmado: true,
    texto: 'Aulas na Loft English, para quem está em São Gabriel da Palha e na região Norte do Espírito Santo.' as string | null,
  },
  online: {
    /** CONFIRMADO pela proprietária em 08/12/2026 (aulas ao vivo, para todo o Brasil). */
    confirmado: true,
    texto: 'Aulas ao vivo pela internet, com professor, para estudar de qualquer lugar do Brasil.' as string | null,
  },
};

/**
 * Formatos de turma — CONFIRMADOS em 08/12/2026: aulas individuais (VIP) e em pequenos grupos.
 * Quais formatos valem para cada curso (Kids/Teens/Adults) AINDA NÃO foi informado: não detalhar por curso.
 */
export const formatosDeAula = [
  { titulo: 'Aulas individuais (VIP)', texto: 'Só você e o professor, com o conteúdo no seu ritmo.' },
  { titulo: 'Pequenos grupos', texto: 'Turmas reduzidas para praticar a conversação com outras pessoas.' },
] as const;

/**
 * Aula experimental — CONFIRMADA em 08/12/2026: a primeira aula é gratuita e sem compromisso;
 * matrícula e qualquer pagamento só depois dela. Canal de agendamento e horários NÃO informados:
 * o agendamento usa o canal oficial disponível (WhatsApp quando confirmado; até lá, Instagram).
 */
export const aulaExperimental = {
  disponivel: true,
  nota: 'A primeira aula é gratuita e sem compromisso.',
};

/** Mensagem inicial sugerida para o WhatsApp (sem dados pessoais na URL). */
const WHATSAPP_MESSAGE = 'Olá! Vim pelo site da Loft English e gostaria de informações';

export interface ContactAction {
  href: string;
  label: string;
  shortLabel: string;
  channel: 'whatsapp' | 'instagram';
  external: true;
}

/**
 * CTA principal de contato. Usa o WhatsApp automaticamente quando
 * `contact.whatsappE164` for preenchido; até lá, Instagram oficial.
 * @param topic categoria opcional (ex.: "Kids") usada na mensagem do WhatsApp.
 */
export function primaryContact(topic?: string): ContactAction {
  if (contact.whatsappE164) {
    const text = topic ? `${WHATSAPP_MESSAGE} sobre ${topic}.` : `${WHATSAPP_MESSAGE}.`;
    return {
      href: `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(text)}`,
      label: 'Falar pelo WhatsApp',
      shortLabel: 'WhatsApp',
      channel: 'whatsapp',
      external: true,
    };
  }
  return {
    href: contact.instagramUrl,
    label: 'Falar pelo Instagram',
    shortLabel: 'Instagram',
    channel: 'instagram',
    external: true,
  };
}

/**
 * CTA de agendamento da aula experimental. Mesmo canal de `primaryContact()`;
 * o rótulo diz o que a pessoa vai fazer e `via` diz por onde (sem prometer formulário ou agenda on-line).
 */
export function trialContact(): ContactAction & { via: string } {
  const base = primaryContact();
  const href = contact.whatsappE164
    ? `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(`${WHATSAPP_MESSAGE} sobre a aula experimental.`)}`
    : base.href;
  return {
    ...base,
    href,
    label: 'Agendar minha aula experimental',
    shortLabel: 'Agendar aula',
    via: contact.whatsappE164 ? 'pelo WhatsApp, telefone ou Instagram' : `pelo Instagram ${contact.instagramHandle}`,
  };
}

/**
 * Opções da janela "Agendar aula experimental" (EscolherContato.astro), aberta pelos botões de agendamento.
 * Só existe com WhatsApp confirmado; sem ele, os botões levam direto ao Instagram.
 */
export function trialOptions() {
  if (!contact.whatsappE164) return null;
  const tel = `+${contact.whatsappE164}`;
  return {
    numero: contact.phoneDisplay ?? tel,
    whatsapp: `https://wa.me/${contact.whatsappE164}?text=${encodeURIComponent(`${WHATSAPP_MESSAGE} sobre a aula experimental.`)}`,
    telefone: `tel:${tel}`,
    instagram: contact.instagramUrl,
  };
}

/** Atributos que fazem um botão de agendamento abrir a janela de escolha (vazio sem WhatsApp). */
export const trialChooserAttrs: Record<string, string> = contact.whatsappE164
  ? { 'data-escolher-contato': '', 'aria-haspopup': 'dialog' }
  : {};
/** Texto para leitor de tela no fim desses botões. */
export const trialLinkHint = contact.whatsappE164 ? '(abre as opções de contato)' : '(abre em nova aba)';

/** true quando a build tem domínio definitivo (SITE_URL). Sem ele: prévia não indexável. */
export const isProductionSite =
  Boolean(import.meta.env?.SITE) &&
  !String(import.meta.env.SITE).includes('localhost') &&
  // PUBLIC_NOINDEX=true: prévia publicada (ex.: GitHub Pages) que não deve ser indexada.
  import.meta.env?.PUBLIC_NOINDEX !== 'true';

// Endereço sem confirmação da escola não vai para o site oficial (nem nos dados estruturados).
if (isProductionSite && !flags.addressConfirmed) {
  contact.addressLine = null;
  contact.zip = null;
  contact.mapsUrl = null;
}
