import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';

export const metadata: Metadata = subpageMetadata({
  title: 'Privacidade | Codice',
  description: 'Política de privacidade da Codice (LGPD): quais dados tratamos quando você fala com a gente pelo WhatsApp, o que o site mede, por quanto tempo e como exercer seus direitos.',
  path: '/privacy',
});

const h2 = 'pt-6 text-[length:clamp(1.375rem,2.2vw,1.75rem)] font-medium leading-[1.2] text-ink';
const link = 'underline decoration-line underline-offset-[5px] hover:decoration-current';

export default function PrivacyPage() {
  return (
    <Subpage
      breadcrumb={{ name: 'Privacidade', path: '/privacy' }}
      title="Privacidade"
      lead={<>Este site não usa cookies, formulários nem anúncios. A Codice só trata os dados que você mesmo envia ao
        pedir um orçamento e as informações técnicas que a hospedagem registra para o site funcionar.</>}
    >
      <div className={prose}>
        <p>Atualizada em 2 de dezembro de 2026.</p>

        <h2 className={h2}>Quem é o controlador</h2>
        <p>
          Codice, Sinop, Mato Grosso. Ainda não temos CNPJ para informar aqui. Para qualquer assunto sobre seus dados,
          use a <a className={link} href="/contact">página de contato</a>.
        </p>

        <h2 className={h2}>Quais dados tratamos</h2>
        <p>
          O site não tem formulário nem cadastro. O botão de WhatsApp abre uma conversa no seu aplicativo, e só
          recebemos o que você escrever ali, como nome, telefone e detalhes do seu negócio. O WhatsApp é operado pela
          Meta, que trata a conversa conforme a política dela.
        </p>
        <p>
          O site fica na Vercel. Como em qualquer hospedagem, ela registra dados técnicos de cada acesso, como endereço
          IP e tipo de navegador. Para acompanhar a velocidade das páginas, usamos o Vercel Speed Insights. Ele
          registra o endereço da página, medidas de desempenho, tipo de dispositivo, sistema, navegador, velocidade da
          rede e país. Segundo a Vercel, esses dados não são associados a um visitante nem a um endereço IP.
        </p>
        <p>
          A API pública e o servidor MCP do site usam seu endereço IP por até um minuto, só na memória do servidor, para limitar
          requisições em excesso. Ele não é gravado.
        </p>

        <h2 className={h2}>Para quê e com qual base legal</h2>
        <p>
          Usamos o que você envia para responder, montar a proposta e, se fecharmos, executar o serviço. A base é a
          execução de contrato e de procedimentos preliminares a pedido seu (LGPD, art. 7º, V). Os dados técnicos da
          hospedagem e do Speed Insights servem para manter o site rápido e seguro, com base no legítimo interesse
          (art. 7º, IX). Não vendemos nem cedemos dados para marketing.
        </p>

        <h2 className={h2}>Com quem compartilhamos</h2>
        <p>
          Só com os operadores citados acima, Vercel e Meta/WhatsApp, e com a equipe da Codice que atende você.
          Também podemos compartilhar dados quando a lei exigir.
        </p>

        <h2 className={h2}>Por quanto tempo guardamos</h2>
        <p>
          Guardamos a conversa durante o atendimento e a vigência do contrato. Depois, só pelo prazo que a lei exigir
          ou para nos defendermos em caso de disputa. Se não houver contrato, apagamos a conversa quando você pedir.
          Os registros da Vercel seguem a política dela.
        </p>

        <h2 className={h2}>Transferência para o exterior</h2>
        <p>
          A Vercel e a Meta podem processar dados em servidores fora do Brasil. Isso decorre dos serviços que
          usamos, e a transferência segue o art. 33 da LGPD.
        </p>

        <h2 className={h2}>Seus direitos</h2>
        <p>
          Conforme o art. 18 da LGPD, você pode pedir a confirmação de que tratamos seus dados, o acesso a eles, a
          correção, a anonimização, o bloqueio ou a eliminação, a portabilidade, a informação sobre com quem
          compartilhamos e, quando o tratamento depender de consentimento, a revogação dele.
        </p>
        <p>
          Para exercer qualquer um desses direitos, fale conosco pela <a className={link} href="/contact">página de
          contato</a>. Se não ficar satisfeito com a resposta, você pode reclamar à Autoridade Nacional de Proteção de
          Dados (ANPD), em <a className={link} href="https://www.gov.br/anpd" rel="noopener noreferrer">gov.br/anpd</a>.
        </p>
      </div>
    </Subpage>
  );
}
