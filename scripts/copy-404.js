import fs from 'fs';
import path from 'path';

if (fs.existsSync('dist/index.html')) {
  fs.copyFileSync('dist/index.html', 'dist/404.html');
  console.log('SPA 404.html copied successfully for GitHub Pages routing.');

  // Pre-generate routes for direct GitHub Pages static hosting
  const routes = ['forms/beleza', 'historia', 'servicos', 'diagnostico', 'diagnostico/comecar', 'calculadora-advogado'];
  // Título, descrição e imagem que aparecem quando o link da página é compartilhado (WhatsApp, LinkedIn).
  // As páginas fora desta lista usam os do index.html.
  const META = {
    'calculadora-advogado': {
      title: 'Advogado em 2027: CPF ou sociedade? | Calculadora OECO',
      description: 'Coloque os seus honorários e veja quanto pagaria em 2027 no CPF, já com a CBS, e numa sociedade no Simples Nacional, contando o custo de manter a sociedade.',
      image: 'og-calculadora-advogado-v2.png',
    },
    diagnostico: {
      title: 'Diagnóstico financeiro | OECO Financial Solutions',
      description: 'Em duas conversas, a OECO analisa o financeiro da sua empresa e entrega um laudo com os 5 gargalos que mais custam dinheiro, com o impacto estimado em reais.',
    },
    servicos: {
      title: 'Serviços | OECO Financial Solutions',
      description: 'BPO Financeiro, CFO as a Service e o sistema OECO Start, todos com o Método OECO.',
    },
    historia: {
      title: 'Nossa história | OECO Financial Solutions',
      description: 'Não viemos para derrubar a árvore. Viemos para construir a estrutura.',
    },
  };
  const base = fs.readFileSync('dist/index.html', 'utf8');
  const withMeta = (route, m) => {
    let html = base.replace(/<title>[^<]*<\/title>/, `<title>${m.title}</title>`);
    const set = (attr, key, value) => {
      html = html.replace(new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`), `$1${value}$2`);
    };
    set('property', 'og:title', m.title);
    set('name', 'twitter:title', m.title);
    set('name', 'description', m.description);
    set('property', 'og:description', m.description);
    set('name', 'twitter:description', m.description);
    set('property', 'og:url', `https://oecofs.com/${route}`);
    html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1https://oecofs.com/${route}$2`);
    if (m.image) {
      set('property', 'og:image', `https://oecofs.com/images/brand/${m.image}`);
      set('name', 'twitter:image', `https://oecofs.com/images/brand/${m.image}`);
    }
    return html;
  };
  for (const route of routes) {
    const routeDir = path.join('dist', route);
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), META[route] ? withMeta(route, META[route]) : base);
    console.log(`Generated static route: ${route}/index.html`);
  }
} else {
  console.warn('dist/index.html not found, skipping 404.html copy.');
}
