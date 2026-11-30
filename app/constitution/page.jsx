import Link from "next/link";
import { Icon } from "@/components/icons";
import { Breadcrumbs } from "@/components/site";
import { getConstitution } from "@/lib/constitution.mjs";

export const metadata = { title: "Конституция" };
export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "long",
  timeZone: "Europe/Moscow",
});

export default async function ConstitutionPage() {
  const constitution = await getConstitution().catch(() => null);

  return (
    <main id="main" className="container subpage">
      <Breadcrumbs>Конституция</Breadcrumbs>
      <p className="eyebrow section-eyebrow">Основной закон Союза</p>
      <h1 className="serif">Конституция СОКШ</h1>
      {constitution?.body ? (
        <article className="document">
          <div className="document-meta"><Icon name="file" /> Редакция от <time dateTime={constitution.updatedAt}>{dateFormat.format(new Date(constitution.updatedAt))}</time></div>
          <div className="document-text">{constitution.body}</div>
        </article>
      ) : (
        <div className="document empty-document">
          <span className="directory-icon directory-blue"><Icon name="file" size={27} /></span>
          <h2 className="serif">{constitution ? "Текст пока не опубликован" : "Документ временно недоступен"}</h2>
          {constitution && <p>Опубликованная редакция появится на этой странице.</p>}
        </div>
      )}
      <Link className="button button-paper" href="/">На главную <Icon className="button-arrow" name="arrow" size={18} /></Link>
    </main>
  );
}
