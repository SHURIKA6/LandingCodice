import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';

export const metadata: Metadata = subpageMetadata({
  title: 'Termos de serviço | Codice',
  description: 'Termos de serviço da Codice: escopo e prazo por escrito, pagamento em entrada e saldo, cancelamento, entrega do código e foro.',
  path: '/terms',
});

const h2 = 'pt-6 text-[length:clamp(1.375rem,2.2vw,1.75rem)] font-medium leading-[1.2] text-ink';
const link = 'underline decoration-line underline-offset-[5px] hover:decoration-current';

export default function TermsPage() {
  return (
    <Subpage
      breadcrumb={{ name: 'Termos de serviço', path: '/terms' }}
      title="Termos de serviço"
      lead={<>As regras gerais de quando a Codice faz um trabalho para você. O que for específico do seu projeto
        fica na proposta, por escrito, antes de começar.</>}
    >
      <div className={prose}>
        <p>Atualizados em 2 de dezembro de 2026.</p>

        <h2 className={h2}>Escopo, prazo e valor</h2>
        <p>
          Antes de começar, combinamos por escrito o que será entregue, em quanto tempo e por qual valor. Só o que
          estiver nessa proposta faz parte do serviço. Mudanças depois disso, como novas páginas ou funções, têm
          orçamento separado.
        </p>

        <h2 className={h2}>Pagamento</h2>
        <p>
          O valor é pago em duas partes: uma entrada para iniciar e o saldo antes da entrega final. As datas e os
          valores de cada parte ficam na proposta. Domínio e hospedagem, quando houver, são pagos por você, nas suas
          próprias contas.
        </p>

        <h2 className={h2}>Cancelamento</h2>
        <p>
          Se você cancelar antes de começarmos o trabalho, devolvemos a entrada. Se cancelar depois de iniciado, a
          entrada cobre o que já foi feito, e devolvemos de forma proporcional o valor pago pelo que ainda não foi
          feito.
        </p>

        <h2 className={h2}>Código e acessos</h2>
        <p>
          Depois da quitação, entregamos a você o código e os acessos do que foi feito. Até lá, eles ficam com a Codice.
        </p>

        <h2 className={h2}>Suporte</h2>
        <p>
          Suporte e manutenção depois da entrega são combinados à parte. Defeitos do que foi entregue dentro do
          escopo corrigimos sem custo.
        </p>

        <h2 className={h2}>Dados pessoais</h2>
        <p>
          O tratamento dos seus dados está na <a className={link} href="/privacy">política de privacidade</a>.
        </p>

        <h2 className={h2}>Foro</h2>
        <p>
          Qualquer disputa sobre estes termos ou sobre um serviço será resolvida no foro de Sinop, Mato Grosso.
        </p>
      </div>
    </Subpage>
  );
}
