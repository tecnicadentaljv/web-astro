import { useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navegacion, telefonoUrl, CTA_TELEFONO } from '@data/site';
import { Phone, List, X } from '@phosphor-icons/react';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="shell">
        <a href="/" aria-label="Técnica Dental JV, inicio">
          <img src="/marca.svg" width="160" height="51" alt="Técnica Dental JV" />
        </a>
        <button
          ref={toggle}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <List />}Menú
        </button>
        <nav id="menu" aria-label="Principal" className={open ? 'opened' : ''}>
          {navegacion.map((n) => (
            <NavLink key={n.href} to={n.href} onClick={() => setOpen(false)}>
              {n.texto}
            </NavLink>
          ))}
        </nav>
        <a className="call" href={telefonoUrl}>
          <Phone size={19} />
          {CTA_TELEFONO}
        </a>
      </div>
    </header>
  );
}
