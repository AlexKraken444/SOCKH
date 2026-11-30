"use client";

import { useActionState, useState } from "react";
import { Icon } from "@/components/icons";
import { login, publishConstitution } from "./actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, { message: "" });
  return (
    <form className="admin-form" action={action}>
      <label htmlFor="password">Пароль администратора</label>
      <input id="password" name="password" type="password" autoComplete="current-password" maxLength={512} required />
      {state.message && <p className="form-message error" role="alert">{state.message}</p>}
      <button className="button button-dark" disabled={pending} type="submit">
        <Icon name="lock" size={19} /> {pending ? "Выполняется вход…" : "Войти"} <Icon className="button-arrow" name="arrow" size={18} />
      </button>
    </form>
  );
}

export function EditorForm({ constitution, bodyLimit }) {
  const [body, setBody] = useState(constitution.body);
  const [state, action, pending] = useActionState(publishConstitution, {
    revision: constitution.revision,
    status: "",
    message: "",
  });

  return (
    <form className="admin-form" action={action}>
      <div className="editor-label">
        <label htmlFor="body">Текст Конституции</label>
        <span id="editor-help">Пустой текст снимает редакцию с публикации.</span>
      </div>
      <input type="hidden" name="revision" value={state.revision} />
      <textarea id="body" name="body" rows={15} maxLength={bodyLimit} value={body} onChange={(event) => setBody(event.target.value)} aria-describedby="editor-help" readOnly={pending} />
      <div className="editor-actions">
        <button className="button button-dark" type="submit" disabled={pending}>
          {pending ? "Сохранение…" : "Опубликовать"} <Icon className="button-arrow" name="arrow" size={18} />
        </button>
        {state.message && <p className={`form-message ${state.status}`} role={state.status === "error" ? "alert" : "status"}>{state.message}</p>}
      </div>
    </form>
  );
}
