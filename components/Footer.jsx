import Image from "next/image";
import Link from "next/link";
import Sparkle from "./Sparkle";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <h2 className="chrome-text footer-title">Elevated<br />Basics</h2>
        <Image src="/img/logo.png" alt="DO48 Studios" width={916} height={528} className="footer-logo" />
      </div>
      <div className="footer-cols">
        <div>
          <span className="label">Tienda</span>
          <Link href="/#tienda">Todo</Link>
          <Link href="/#blancas">Light</Link>
          <Link href="/#negras">Dark</Link>
        </div>
        <div>
          <span className="label">Studio</span>
          <Link href="/#nosotros">Nosotros</Link>
          <Link href="/#lookbook">Lookbook</Link>
          <span className="muted">Medellín, Colombia</span>
        </div>
        <div>
          <span className="label">Social</span>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://wa.me/573000000000" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} DO48 Studios. Todos los derechos reservados.</span>
        <Sparkle size={14} />
        <span>Lo básico nunca tiene que ser común.</span>
      </div>
    </footer>
  );
}
