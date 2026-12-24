import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import Layout from '@components/layout/Layout';
import Envio from '@pages/Envio';
import Home from '@pages/Home';
import QuienesSomos from '@pages/QuienesSomos';
import QueHacemos from '@pages/QueHacemos';
import Tecnologia from '@pages/Tecnologia';
import Contacto from '@pages/Contacto';
import Blog from '@pages/Blog';
import Legal from '@pages/Legal';
import NoEncontrada from '@pages/NoEncontrada';

/**
 * Al cambiar de página volvemos arriba, salvo que la URL traiga un ancla:
 * el bento de especialidades enlaza a /que-hacemos#protesis-fija y similares,
 * y ahí hay que ir al bloque, no al principio.
 */
function ScrollArriba() {
  const { pathname, hash } = useLocation();

  const anterior = useRef(pathname);
  useEffect(() => {
    const cambio = anterior.current !== pathname;
    anterior.current = pathname;
    if (hash) {
      const destino = document.getElementById(hash.slice(1));
      if (destino) {
        if (!destino.hasAttribute('tabindex')) destino.tabIndex = -1;
        destino.focus({ preventScroll: true });
        destino.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }
    }
    if (cambio) document.getElementById('contenido')?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollArriba />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/quienes-somos" element={<QuienesSomos />} />
          <Route path="/que-hacemos" element={<QueHacemos />} />
          <Route path="/tecnologia" element={<Tecnologia />} />
          <Route path="/como-enviar-un-caso" element={<Envio />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/aviso-legal" element={<Legal tipo="aviso" />} />
          <Route path="/privacidad" element={<Legal tipo="privacidad" />} />
          <Route path="/cookies" element={<Legal tipo="cookies" />} />
          <Route path="*" element={<NoEncontrada />} />
        </Routes>
      </Layout>
    </>
  );
}
