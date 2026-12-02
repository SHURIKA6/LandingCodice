import type { Metadata } from 'next';
import { subpageMetadata } from '../../data/metadata';
import { Subpage, prose } from '../../components/Subpage';
import { LinkRows } from '../../components/LinkRows';

export const metadata: Metadata = subpageMetadata({
  title: 'Codice Developers: API, OpenAPI e recursos para desenvolvedores',
  description: 'API pública da Codice: endpoints versionados, especificação OpenAPI, manifest MCP, CLI e recursos para agentes.',
  keywords: ['Codice', 'Codice developers', 'Codice API', 'OpenAPI', 'MCP server', 'CLI'],
  path: '/developers',
});

const resources = [
  { href: '/docs', name: 'docs', note: 'documentação e recursos técnicos' },
  { href: '/openapi.json', name: 'openapi.json', note: 'especificação OpenAPI da API' },
  { href: '/api', name: 'api', note: 'índice da API pública' },
  { href: '/api/health', name: 'api/health', note: 'estado do serviço' },
  { href: '/api/contacts', name: 'api/contacts', note: 'contatos públicos do estúdio' },
  { href: '/.well-known/mcp', name: '.well-known/mcp', note: 'servidor MCP, handshake JSON-RPC' },
  { href: '/.well-known/mcp.json', name: '.well-known/mcp.json', note: 'manifest MCP' },
  { href: '/llms.txt', name: 'llms.txt', note: 'guia para agentes' },
  { href: '/llms-full.txt', name: 'llms-full.txt', note: 'guia completo para agentes' },
  { href: '/sitemap.xml', name: 'sitemap.xml', note: 'lista de URLs indexáveis' },
];

export default function DevelopersPage() {
  return (
    <Subpage
      breadcrumb={{ name: 'Desenvolvedores', path: '/developers' }}
      title={<>API e recursos para <em>desenvolvedores</em> da Codice</>}
      lead={<>Os recursos abaixo são públicos e legíveis por máquina, criados para que agentes e integrações acessem
        informações do estúdio sem registro e sem autenticação.</>}
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-x-24 lg:[align-items:start]">
        <div className={prose}>
          <p>
            A API é versionada: use <code translate="no">/api/v1</code> para um caminho estável; <code translate="no">/api</code> é o alias da
            versão atual. Descontinuações são anunciadas com <code translate="no">Deprecation</code> e <code translate="no">Sunset</code>. Todos os
            endpoints retornam <code translate="no">RateLimit-Limit</code>, <code translate="no">RateLimit-Remaining</code>,{' '}
            <code translate="no">RateLimit-Reset</code> e, em 429, <code translate="no">Retry-After</code>.
          </p>
          <p>
            A API é somente leitura e não exige autenticação. <code translate="no">/api/health</code> informa o estado do serviço e <code translate="no">/api/contacts</code>
            retorna os contatos públicos do estúdio. A especificação completa está em <code translate="no">/openapi.json</code> e o índice de
            endpoints em <code translate="no">/api</code>.
          </p>
        </div>
        <div><h2 className="sr-only">Recursos</h2><LinkRows items={resources} /></div>
      </div>
    </Subpage>
  );
}
