# Site da OECO (oecofs.com)

Site institucional da OECO Financial Solutions (Vite + React 19 + Tailwind 4 + framer-motion). Responda sempre em português do Brasil, em linguagem simples: o dono do projeto não é desenvolvedor.

## Regras do projeto

- **A direção visual e as alegações já decididas vencem qualquer padrão de skill.** Direção "editorial com assinatura": base linho, café e verde, títulos com serifa e o fio da tecelã ligando as seções. Nada de "50+ parceiros". A experiência na Carta deve ser descrita com exatidão e sem exagero. O vídeo de marca nunca vai no hero. Os detalhes estão nas memórias do projeto.
- **Oferta, preços e prazos seguem as decisões registradas.** Sem preço dos planos de BPO no site (o valor vem depois do diagnóstico; decisão de 16/12/2026), diagnóstico pago de R$ 350 com 60 min, segmento prioritário advocacia. Não reintroduza diagnóstico gratuito nem prometa conciliação diária desde o primeiro mês.
- **Alegações moderadas e comprováveis** (regras do CFC; o público é conservador).
- **Toda página tem uma seção de Perguntas frequentes** (FAQ), escrita para GEO e SEO: pergunta no jeito do cliente, primeira frase já responde.
- **SEO** técnico (robots, sitemap, dados estruturados) fica para depois do redesign.

## Ferramentas instaladas neste projeto

- **Taste** (`.claude/skills/design-taste-frontend`, Leonxlnx/taste-skill): direção de arte para páginas sem cara de IA. Ela traz um verificador que roda no Chrome (`scripts/gate.mjs`). Use os critérios de qualidade dela, mas a paleta, as fontes e a assinatura são as do site (acima). Ela sugere fotos de banco quando o cliente não tem: aqui, use as fotos reais da OECO e do ensaio do Matheus.
- **Ponytail** (plugin): a solução mais simples que funciona, sem bibliotecas nem abstrações desnecessárias. `/ponytail` mostra ou troca o modo; `/ponytail-review` revisa a mudança atual.
- **Marketing Skills** (plugin do usuário, prefixo `marketing-skills:`): copywriting, cro, seo-audit, site-architecture, pricing, offers, competitors.

## Como trabalhar (regras de Andrej Karpathy, via multica-ai/andrej-karpathy-skills)

Diretrizes para evitar erros comuns de IA programando. Elas favorecem cautela em vez de velocidade; em tarefas triviais, use o bom senso.

### 1. Pense antes de codar
- Diga as suposições explicitamente. Na dúvida, pergunte.
- Se houver mais de uma interpretação, apresente-as; não escolha em silêncio.
- Se existir um caminho mais simples, diga. Discorde quando fizer sentido.
- Se algo estiver confuso, pare, diga o que está confuso e pergunte.

### 2. Simplicidade primeiro
- Nenhum recurso além do pedido.
- Nenhuma abstração para código usado uma vez só.
- Nenhuma "flexibilidade" ou "configurabilidade" que não foi pedida.
- Nenhum tratamento de erro para cenários impossíveis.
- Se você escreveu 200 linhas e poderiam ser 50, reescreva.

### 3. Mudanças cirúrgicas
- Não "melhore" código, comentários ou formatação vizinhos.
- Não refatore o que não está quebrado.
- Siga o estilo existente.
- Se notar código morto que não é seu, mencione; não apague.
- Remova o que a SUA mudança deixou sem uso.
- Teste: cada linha alterada precisa ter relação direta com o pedido.

### 4. Execução guiada por objetivo
- Transforme o pedido num critério verificável e repita até verificar (por exemplo: "a página abre sem erro no celular e no desktop, e o build passa").
- Em tarefas de vários passos, mostre um plano curto: passo, e como verificar cada um.
