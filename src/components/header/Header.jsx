import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../../assets/logo.png'
import * as S from "./header.module.scss";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={S.header}>
      <div className={S.boxLogo}>
        <img src={Logo} alt="Logo do site" />
        <Link to="/" className={S.logoText}>
          Médicos & Dentistas
        </Link>
      </div>

      <button
        className={S.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Abrir menu"
      >
        ☰
      </button>

      <nav className={`${S.nav} ${menuOpen ? S.open : ''}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link to="/voluntario" onClick={() => setMenuOpen(false)}>
          Seja Voluntário
        </Link>
      </nav>
    </header>
  );
}
