/**
 * Perguntas frequentes — somente respostas sustentadas pelo dossiê ou pela
 * configuração central. Quando a proprietária confirmar dados (endereço,
 * idades, modalidades), as respostas passam a usá-los automaticamente.
 */
import { site, contact, primaryContact } from '../config/site';

export interface FaqItem {
  q: string;
  /** HTML simples e controlado (sem conteúdo de terceiros). */
  a: string;
}

const channel = primaryContact();
const channelLink = `<a href="${channel.href}" target="_blank" rel="noopener noreferrer">${
  channel.channel === 'whatsapp' ? 'WhatsApp' : `Instagram oficial (${contact.instagramHandle})`
}</a>`;

const whereAnswer = contact.addressLine
  ? `O endereço da Loft English é ${contact.addressLine}, ${site.city} – ${site.state}.${
      contact.mapsUrl ? ` <a href="${contact.mapsUrl}" target="_blank" rel="noopener noreferrer">Ver no mapa</a>.` : ''
    }`
  : `A Loft English está em ${site.city}, no ${site.stateName}. Para orientações sobre endereço e atendimento presencial, fale com a equipe pelo ${channelLink}.`;

export const faq: FaqItem[] = [
  {
    q: 'Para quem são os cursos de inglês da Loft English?',
    a: 'Para crianças, adolescentes e adultos: inglês para crianças no <strong>Kids</strong>, para adolescentes no <strong>Teens</strong> e para adultos no <strong>Adults</strong>, em aulas individuais (VIP) ou em pequenos grupos. Idades e organização das turmas são informadas diretamente pela equipe.',
  },
  {
    q: 'Como funciona a aula experimental?',
    a: `Primeiro, você agenda a aula pelo ${channelLink}. Depois, participa da aula, que é <strong>gratuita e sem compromisso</strong>, conhece a metodologia ${site.methodName} e decide se quer se matricular. Qualquer pagamento só acontece depois da aula experimental.`,
  },
  {
    q: 'A Loft English oferece aulas de inglês online?',
    a: `Sim. Além das aulas presenciais em ${site.city} e região Norte do ${site.stateName}, a escola oferece <strong>aulas online ao vivo</strong> para alunos de todo o Brasil. Consulte dias e horários pelo ${channelLink}.`,
  },
  {
    q: 'Onde fica a escola de inglês?',
    a: whereAnswer,
  },
  {
    q: 'Quanto custa o curso de inglês na Loft English?',
    a: `Valores e condições são informados diretamente pela escola, pelo ${channelLink}. A primeira aula é gratuita, e a matrícula só acontece se você decidir continuar depois dela.`,
  },
];
