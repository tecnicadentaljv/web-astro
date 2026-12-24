import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, X } from '@phosphor-icons/react';
import type { PreferenciaMapa } from '@/lib/mapa';
type Props = {
  actual: PreferenciaMapa | null;
  elegir: (v: PreferenciaMapa) => void;
  cerrar: () => void;
};
export default function AvisoCookies({ actual, elegir, cerrar }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.focus({ preventScroll: true });
    return () => dialog.close();
  }, []);
  return (
    <dialog
      id="preferencias"
      tabIndex={-1}
      ref={ref}
      aria-labelledby="cookie-title"
      aria-describedby="cookie-info"
      onCancel={cerrar}
    >
      <div className="cookie-top">
        <ShieldCheck size={26} weight="duotone" />
        <h2 id="cookie-title">Cookies y mapas</h2>
        <button aria-label="Cerrar preferencias" onClick={cerrar}>
          <X size={19} />
        </button>
      </div>
      <p id="cookie-info">
        No medimos visitas ni clics. Si aceptas, podrás ver el mapa en Contacto. Google puede usar
        cookies y recibirá tu dirección IP al cargarlo.
      </p>
      <p>
        Guardamos tu elección en este navegador.{' '}
        <Link to="/cookies" onClick={cerrar}>
          Más información
        </Link>
      </p>
      {actual && <p>Mapa de Google {actual === 'aceptado' ? 'activado' : 'desactivado'}.</p>}
      <div className="choices">
        <button onClick={() => elegir('rechazado')}>Rechazar</button>
        <button onClick={() => elegir('aceptado')}>Aceptar</button>
      </div>
    </dialog>
  );
}
