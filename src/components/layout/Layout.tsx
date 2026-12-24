import { useEffect, useState, type ReactNode } from 'react';
import { claveMapa, MapaContext, type PreferenciaMapa } from '@/lib/mapa';
import Header from './Header';
import Footer from './Footer';
import ContactoFlotante from './ContactoFlotante';
import AvisoCookies from './AvisoCookies';

export default function Layout({ children }: { children: ReactNode }) {
  const [opcion, setOpcion] = useState<PreferenciaMapa | null>(null);
  const [abierta, setAbierta] = useState(false);
  useEffect(() => {
    function sincronizar() {
      let valor = null;
      try {
        valor = localStorage.getItem(claveMapa);
      } catch {
        /* La elección durará esta visita. */
      }
      const actual = valor === 'aceptado' || valor === 'rechazado' ? valor : null;
      setOpcion(actual);
      setAbierta(!actual);
    }
    sincronizar();
    function cambio(e: StorageEvent) {
      if (e.key === claveMapa || e.key === null) sincronizar();
    }
    window.addEventListener('storage', cambio);
    return () => window.removeEventListener('storage', cambio);
  }, []);
  function elegir(valor: PreferenciaMapa) {
    try {
      localStorage.setItem(claveMapa, valor);
    } catch {
      /* Se conserva en memoria. */
    }
    setOpcion(valor);
    setAbierta(false);
  }
  const configurar = () => setAbierta(true);
  return (
    <MapaContext.Provider value={{ permitido: opcion === 'aceptado', configurar }}>
      <div className="site-frame min-h-dvh bg-fondo text-tinta antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-acento focus:px-4 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" tabIndex={-1}>
          {children}
        </main>
        <Footer onAbrirPreferencias={configurar} />
        <ContactoFlotante />
        {abierta && (
          <AvisoCookies actual={opcion} elegir={elegir} cerrar={() => setAbierta(false)} />
        )}
      </div>
    </MapaContext.Provider>
  );
}
