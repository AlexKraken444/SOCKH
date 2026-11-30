import Link from "next/link";
import { Breadcrumbs } from "@/components/site";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <main id="main" className="container subpage">
      <Breadcrumbs>Ошибка 404</Breadcrumbs>
      <h1 className="serif">Страница не найдена</h1>
      <Link className="button button-dark" href="/">На главную <Icon className="button-arrow" name="arrow" size={18} /></Link>
    </main>
  );
}
