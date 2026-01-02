import S from "./Footer.module.scss";
import { FaHeart, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";
import Logo from '../../assets/logo.png'


export default function Footer() {
  return (
    <footer className={S.footer}>
      <div className={S.content}>

        <div className={S.section}>
          <div className={S.logo}>
            <img src={Logo} alt="Logo do site, coração verde" />
            <span>Médicos & Dentistas</span>
          </div>
          <p className={S.description}>
            Saúde e cuidado sem barreiras para <br />
            toda comunidade.
          </p>
        </div>

        <div className={S.section}>
          <h4>Contato</h4>
          <ul>
            <li>
              <FaEnvelope /> contato@medico-dentista.org
            </li>
            <li>
              <FaPhoneAlt /> (11) 3000-0000
            </li>
            <li>
              <FaMapMarkerAlt /> São Paulo, Brasil
            </li>
          </ul>
        </div>

        <div className={S.section}>
          <h4>Redes Sociais</h4>
          <ul className={S.links}>
            <li><a href="#">Facebook</a></li>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">LinkedIn</a></li>
          </ul>
        </div>
      </div>

      <div className={S.bottom}>
        © 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.
      </div>
    </footer>
  );
}
