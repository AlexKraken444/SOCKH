import Image from "next/image";
import Link from "next/link";
import { Icon } from "./icons";

export function Flag({ className, priority = false, decorative = false, sizes = "100vw" }) {
  return (
    <Image
      className={className}
      src="/SOCKH_FLAG.jpg"
      width={1280}
      height={720}
      alt={decorative ? "" : "Флаг СОКШ с синим и розовым полями и жёлтой полосой с эмблемой"}
      preload={priority}
      sizes={sizes}
      unoptimized
    />
  );
}

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="СОКШ, главная страница">
      <span className="brand-flag"><Flag decorative sizes="44px" /></span>
      <span className="brand-name">СОКШ<span>Официальный портал</span></span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <nav className="main-nav" aria-label="Основная навигация">
          <Link href="/constitution">Конституция</Link>
          <Link href="/#symbols">Символика</Link>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand"><Brand /><p>Учебный проект. Государство вымышленное.</p></div>
        <nav className="footer-nav" aria-label="Навигация в подвале">
          <Link href="/constitution">Конституция</Link>
          <Link href="/#symbols">Символика</Link>
          <Link href="/admin"><Icon name="lock" size={15} /> Администрация</Link>
        </nav>
      </div>
    </footer>
  );
}

export function Breadcrumbs({ children }) {
  return (
    <nav className="breadcrumbs" aria-label="Навигационная цепочка">
      <Link href="/">Главная</Link><Icon name="chevron" size={14} /><span aria-current="page">{children}</span>
    </nav>
  );
}
