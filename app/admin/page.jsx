import Link from "next/link";
import { cookies } from "next/headers";
import { Breadcrumbs } from "@/components/site";
import { Icon } from "@/components/icons";
import { bodyLimit, getConstitution, storageMode } from "@/lib/constitution.mjs";
import { isAdminConfigured, sessionCookieName, verifySession } from "@/lib/session.mjs";
import { logout } from "./actions";
import { EditorForm, LoginForm } from "./forms";

export const metadata = { title: "Администрация", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authorized = verifySession((await cookies()).get(sessionCookieName)?.value);
  const ready = isAdminConfigured() && storageMode() !== "missing";
  const constitution = ready && authorized ? await getConstitution().catch(() => null) : null;

  return (
    <main id="main" className="container subpage">
      <Breadcrumbs>Администрация</Breadcrumbs>
      <p className="eyebrow section-eyebrow">Служебный раздел</p>
      <h1 className="serif">{authorized ? "Редактор Конституции" : "Вход в администрацию"}</h1>
      {!ready ? (
        <div className="document admin-panel"><p>Для входа администратор должен настроить пароль и хранилище.</p></div>
      ) : authorized ? (
        <>
          <div className="admin-toolbar">
            <Link className="button button-paper" href="/constitution">Открыть документ <Icon className="button-arrow" name="diagonal" size={18} /></Link>
            <form action={logout}><button type="submit" className="button button-paper">Выйти <Icon className="button-arrow" name="arrow" size={18} /></button></form>
          </div>
          <div className="document admin-panel">
            {constitution ? <EditorForm constitution={constitution} bodyLimit={bodyLimit} /> : <p role="alert">Хранилище временно недоступно.</p>}
          </div>
        </>
      ) : (
        <div className="document admin-panel login-panel"><LoginForm /></div>
      )}
    </main>
  );
}
