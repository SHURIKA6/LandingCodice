# Codice

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, React, TypeScript, Tailwind CSS, Lenis, Framer Motion e Three.js, publicado na Vercel em `https://landing-codice.vercel.app`.

## Users

Negócios de Sinop e de todo o Mato Grosso que precisam apresentar seus serviços, organizar o trabalho, facilitar o contato com clientes ou consertar computadores e redes.

## Product Purpose

Mostrar o que a Codice faz e levar o visitante a conversar pelo WhatsApp. A landing apresenta a proposta primeiro e a equipe no fim.

## Positioning

Estúdio de programação e web design em Sinop (MT), com atendimento em todo o estado: soluções tecnológicas e digitais, feitas e explicadas por quem desenvolve.

## Operating Context

Português brasileiro. Contato pelo WhatsApp; atendimento remoto. O botão da home e o flutuante abrem conversa com Fernando.

## Capabilities and Constraints

### Serviços

| Serviço | Pessoa | Escopo que pode ser afirmado |
| --- | --- | --- |
| Consultoria | Fernando Riad | Sem linha de escopo definida |
| Software personalizado | Eduardo Gobatto | Como o Corretor: site e sistema imobiliário com catálogo e área de gestão |
| Site profissional | Victor Rafael | Uma página com até seis seções, para celular e computador |
| Assistência técnica | Jose Vitor | Manutenção e conserto de computadores, notebooks e equipamentos de rede |

Dados em `src/data/services.ts`. Não inferir novos serviços, cargos ou especialidades.

### Pacote de entrada

Site de uma página, com até seis seções. Inclui adaptação a celular e computador, textos organizados a partir de um briefing, fotos e informações reais aprovadas pelo cliente, WhatsApp, localização, metadados básicos, uma rodada consolidada de alterações, configuração e publicação.

- Domínio e eventual hospedagem são pagos pelo cliente, nas contas dele.
- Escopo e condições registrados por escrito antes do início; prazo definido na proposta.
- Correção de defeito não consome a rodada de alterações.
- Mudanças posteriores, novas páginas, lojas, sistemas, consultoria e assistência têm orçamento separado.
- A experiência visual autoral da Codice não faz parte do pacote.

O site publica estes termos por `src/data/faq.ts` e `src/data/services.ts`. `src/data/offer.ts` guarda a oferta, mas nenhuma página o importa hoje.

**Preço:** não aparece no site. O último registrado foi R$ 1.500 (R$ 750 para iniciar e R$ 750 antes da publicação). Confirmar com o dono antes de citar.

### Pessoas e contatos

| Nome | Assinatura no site | WhatsApp | GitHub |
| --- | --- | --- | --- |
| Fernando Riad | Arquitetura e Design | `5566999356646` | `SHURIKA6` |
| Eduardo Gobatto | Engenharia e Produto | `556684184488` | `Edu4rdo-Gobatto` |
| Victor Rafael | Experiência e Sistemas | `556699598519` | `vict0r-rafael` |
| Jose Vitor | Infra e Redes | `556681063600` | `JoseVitor-net` |

Números vêm literalmente de `src/data/site.ts`: não acrescentar nem normalizar dígitos. Não chamar a equipe de estudantes.

## Brand Commitments

Nome “Codice”, escrito em minúsculas na marca, com um quadrado azul. Símbolo: dois Cs entrelaçados, um cromado e um azul. Sistema visual em [DESIGN.md](DESIGN.md).

## Evidence on Hand

- **Corretor:** trabalho real, em produção para a Imobiliária Lucas Gobatto (`https://www.lucasgobattoimoveis.com.br/`). Catálogo, filtros e área de gestão. Os serviços levam ao site; o link do repositório, que não é público, não aparece.
- **Roger Estética Automotiva:** projeto demonstrativo de uma proposta não contratada. Sempre apresentar assim.
- **Nexfort Capital:** projeto da casa; em 28/11/2026 o próprio site se descrevia como prévia de demonstração, pendente de validação do cliente.
- **Capturas:** devem mostrar interfaces reais, com origem registrada ao lado do arquivo.

## Product Principles

- Dizer o que a Codice faz na primeira tela.
- Mostrar pessoas e trabalhos reais.
- Afirmar só o que pode ser verificado: sem depoimentos, métricas, resultados, prazos fixos ou urgência inventados.
- Escopo claro, com o que está dentro e o que é orçado à parte.

## Accessibility & Inclusion

Leitura completa sem JavaScript, com movimento reduzido e com texto ampliado; navegação por teclado com foco visível; alvos de toque de 44 px (dois links dos serviços ainda são menores); textos alternativos nas imagens. Aparelho físico e Safari não têm homologação registrada.
