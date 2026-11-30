import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';
import { LinkRows } from '../../components/LinkRows';

export const metadata: Metadata = subpageMetadata({
  title: 'Codice Docs: Documentação e recursos para desenvolvedores',
  description: 'Recursos técnicos da Codice: API versionada, manifest MCP, sitemap, OpenAPI e guia para agentes.',
  keywords: ['Codice', 'Codice docs', 'API', 'OpenAPI', 'MCP', 'developers'],
  path: '/docs',
});

const resources = [
  { href: '/llms.txt', name: 'llms.txt', note: 'guia para agentes e modelos de linguagem' },
  { href: '/llms-full.txt', name: 'llms-full.txt', note: 'guia completo para agentes' },
  { href: '/sitemap.xml', name: 'sitemap.xml', note: 'lista de URLs indexáveis' },
  { href: '/robots.txt', name: 'robots.txt', note: 'regras de rastreamento' },
  { href: '/.well-known/mcp', name: 'MCP server', note: 'handshake JSON-RPC e informações de contato' },
  { href: '/openapi.json', name: 'openapi.json', note: 'especificação OpenAPI da API pública' },
  { href: '/api', name: 'api', note: 'índice de endpoints públicos' },
  { href: '/api/health', name: 'api/health', note: 'estado do serviço' },
  { href: '/api/contacts', name: 'api/contacts', note: 'contatos públicos do estúdio' },
  { href: '/.well-known/mcp.json', name: '.well-known/mcp.json', note: 'manifest MCP' },
  { href: '/developers', name: 'developers', note: 'API e recursos para desenvolvedores' },
  { href: '/about', name: 'Sobre a Codice' },
  { href: '/contact', name: 'Contato' },
  { href: '/privacy', name: 'Privacidade' },
];

export default function DocsPage() {
  return (
    <Subpage
      title={<>Documentação e recursos para <em>desenvolvedores</em> da Codice</>}
      lead={<>A Codice é um estúdio de programação e web design em Sinop, MT, atendendo todo o Mato Grosso: sites e sistemas
        sob medida, consultoria e manutenção de PCs, notebooks e redes. O pacote de entrada é um site de uma página; o restante tem orçamento separado. Esta
        página reúne os recursos técnicos e os documentos legíveis por agentes e desenvolvedores.</>}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-24 lg:[align-items:start]">
        <div className={prose}>
          <p>
            Versionamento da API: <code translate="no">/api</code> é o alias da versão atual e <code translate="no">/api/v1</code> é o caminho
            estável. Descontinuações são sinalizadas com os cabeçalhos <code translate="no">Deprecation</code> e <code translate="no">Sunset</code>,
            com prazo documentado antes da remoção. Limites de uso retornam cabeçalhos <code translate="no">RateLimit-*</code> e{' '}
            <code translate="no">Retry-After</code> em respostas 429.
          </p>
          <p>
            A API pública é somente leitura e não exige autenticação. /api/health retorna o estado do serviço e
            /api/contacts retorna os contatos públicos do estúdio. A especificação completa está em /openapi.json e o
            índice de endpoints em /api. O manifest MCP expõe a ferramenta get_codice_contact com os contatos
            públicos da equipe.
          </p>
        </div>
        <LinkRows items={resources} />
      </div>
    </Subpage>
  );
}
