import { Phone, WhatsappLogo } from '@phosphor-icons/react';
import { usePedido } from '@/hooks/usePedido';
import { telefonoUrl, CTA_TELEFONO } from '@data/site';
export default function ContactoFlotante() {
  const { href } = usePedido();
  return (
    <nav className="quick" aria-label="Contacto rápido">
      <a href={href} aria-label="Escríbenos por WhatsApp" target="_blank" rel="noopener noreferrer">
        <WhatsappLogo size={21} />
        Escríbenos
      </a>
      <a href={telefonoUrl}>
        <Phone size={19} />
        {CTA_TELEFONO}
      </a>
    </nav>
  );
}
