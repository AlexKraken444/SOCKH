import Link from "next/link";
import { Icon } from "@/components/icons";
import { Flag } from "@/components/site";

export default function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="portal-title">
        <div className="container hero-inner">
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> Государственный портал</p>
            <h1 id="portal-title"><span>Союз Объединённых</span><span>Классов Школы</span></h1>
            <p className="hero-description">Конституция и государственная символика СОКШ.</p>
            <div className="hero-actions">
              <Link className="button button-gold" href="/constitution"><Icon name="book" /> Конституция <Icon className="button-arrow" name="arrow" size={18} /></Link>
              <a className="button button-outline" href="#symbols">Символика <Icon className="button-arrow arrow-down" name="down" size={18} /></a>
            </div>
          </div>
          <figure className="hero-flag">
            <div className="flag-frame"><Flag priority sizes="(max-width: 760px) 90vw, 460px" /></div>
            <figcaption><Icon name="flag" size={15} /> Государственный флаг СОКШ</figcaption>
          </figure>
        </div>
        <div className="tricolor" aria-hidden="true"><span /><span /><span /></div>
      </section>

      <section className="container portal-sections" aria-labelledby="sections-title">
        <div className="section-title">
          <h2 className="serif" id="sections-title">Разделы портала</h2>
          <span className="section-line" />
          <Icon name="building" size={25} />
        </div>
        <div className="directory-grid">
          <Link className="directory-card" href="/constitution">
            <span className="directory-icon directory-blue"><Icon name="book" size={25} /></span>
            <span className="directory-text"><strong>Конституция</strong><span>Основной закон Союза</span></span>
            <span className="directory-arrow"><Icon name="diagonal" size={22} /></span>
          </Link>
          <a className="directory-card" href="#symbols">
            <span className="directory-icon directory-gold"><Icon name="flag" size={25} /></span>
            <span className="directory-text"><strong>Государственная символика</strong><span>Флаг Союза</span></span>
            <span className="directory-arrow"><Icon name="diagonal" size={22} /></span>
          </a>
        </div>
      </section>

      <section className="symbols" id="symbols" aria-labelledby="symbols-title">
        <div className="container symbols-inner">
          <figure className="symbols-flag"><Flag sizes="(max-width: 760px) 90vw, 485px" /></figure>
          <div>
            <p className="eyebrow section-eyebrow">Государственная символика</p>
            <h2 className="serif" id="symbols-title">Флаг Союза</h2>
            <p>Синее и розовое поля разделяет волнистая линия. Справа расположена жёлтая полоса с эмблемой.</p>
            <a className="button button-paper" href="/SOCKH_FLAG.jpg" download="SOCKH_FLAG.jpg"><Icon name="flag" size={18} /> Скачать флаг <Icon className="button-arrow arrow-down" name="down" size={18} /></a>
          </div>
        </div>
      </section>
    </main>
  );
}
