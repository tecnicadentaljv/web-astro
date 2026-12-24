import { useEffect } from 'react';
import { seoRutas } from '@data/seo';
import { faq } from '@data/faq';
import { site } from '@data/site';

interface Seo {
  titulo: string;
  descripcion: string;
  noindex?: boolean;
}

export function useSeo({ titulo, descripcion, noindex = false }: Seo) {
  useEffect(() => {
    const tituloCompleto = titulo.includes(site.nombre) ? titulo : `${titulo} | ${site.nombre}`;
    document.title = tituloCompleto;

    const set = (selector: string, crear: () => HTMLElement, valor: string, attr = 'content') => {
      let el = document.head.querySelector(selector) as HTMLElement | null;
      if (!el) {
        el = crear();
        document.head.appendChild(el);
      }
      el.setAttribute(attr, valor);
    };

    set(
      'meta[name="description"]',
      () => {
        const m = document.createElement('meta');
        m.setAttribute('name', 'description');
        return m;
      },
      descripcion,
    );

    set(
      'meta[property="og:title"]',
      () => {
        const m = document.createElement('meta');
        m.setAttribute('property', 'og:title');
        return m;
      },
      tituloCompleto,
    );

    set(
      'meta[property="og:description"]',
      () => {
        const m = document.createElement('meta');
        m.setAttribute('property', 'og:description');
        return m;
      },
      descripcion,
    );

    const ruta = window.location.pathname.replace(/\/+$/, '') || '/';
    const ld = document.querySelector('script[type="application/ld+json"]');
    if (ld) {
      const schema = JSON.parse(ld.textContent || '{}');
      const graph = schema['@graph'].filter(
        (n: Record<string, string>) => !['FAQPage', 'BreadcrumbList'].includes(n['@type']),
      );
      if (ruta === '/')
        graph.push({
          '@type': 'FAQPage',
          '@id': site.url + '/#faq',
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.pregunta,
            acceptedAnswer: { '@type': 'Answer', text: f.respuesta },
          })),
        });
      else if (seoRutas[ruta])
        graph.push({
          '@type': 'BreadcrumbList',
          itemListElement: ['/', ruta].map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: i ? titulo : 'Inicio',
            item: site.url + r,
          })),
        });
      ld.textContent = JSON.stringify({ ...schema, '@graph': graph });
    }
    const url = site.url + ruta;
    if (seoRutas[ruta]) {
      set(
        'link[rel="canonical"]',
        () => {
          const l = document.createElement('link');
          l.setAttribute('rel', 'canonical');
          return l;
        },
        url,
        'href',
      );

      set(
        'meta[property="og:url"]',
        () => {
          const m = document.createElement('meta');
          m.setAttribute('property', 'og:url');
          return m;
        },
        url,
      );
    } else {
      document.querySelector('link[rel="canonical"]')?.remove();
      document.querySelector('meta[property="og:url"]')?.remove();
    }
    set(
      'meta[name="robots"]',
      () => {
        const m = document.createElement('meta');
        m.setAttribute('name', 'robots');
        return m;
      },
      noindex ? 'noindex, nofollow' : 'index, follow',
    );
  }, [titulo, descripcion, noindex]);
}
