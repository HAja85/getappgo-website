import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Select from "@radix-ui/react-select";
import { demoCopy } from "@/content/demo-copy";
import { mapFormErrors } from "@/content/catalog-ui";
import { useLanguage } from "@/i18n/LanguageProvider";
import { demoRequestSchema } from "@/lib/content/schema";
import { localizedAgents, localizedProducts } from "@/lib/content/localized";
import { readHoneypot, submitDemoRequest } from "@/lib/leads/submit";
import { useDemo } from "./DemoProvider";
import type { DemoIntent } from "@/types";

const emptyForm = {
  name: "",
  company: "",
  email: "",
  phone: "",
  productSlug: "",
  message: "",
};

export function DemoDialog() {
  const { lang } = useLanguage();
  const labels = demoCopy[lang];
  const products = localizedProducts(lang);
  const agents = localizedAgents(lang);
  const { open, closeDemo, productSlug, intent } = useDemo();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formStartedAt, setFormStartedAt] = useState(() => Date.now());

  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setErrors({});
    setFormStartedAt(Date.now());
    setForm({
      ...emptyForm,
      productSlug: productSlug ?? "",
    });
  }, [open, productSlug]);

  const isConnect = intent === "expert";
  const copy = useMemo(
    () =>
      isConnect
        ? { title: labels.expertTitle, subtitle: labels.expertSubtitle, kicker: labels.kickerExpert }
        : { title: labels.title, subtitle: labels.subtitle, kicker: labels.kickerDemo },
    [isConnect, labels],
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = demoRequestSchema.safeParse({
      ...form,
      intent,
      productSlug: isConnect ? form.productSlug || productSlug || "general" : form.productSlug,
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      if (isConnect && next.phone) next.phone = labels.phoneError;
      setErrors(mapFormErrors(lang, next));
      return;
    }

    setStatus("submitting");
    try {
      await submitDemoRequest(parsed.data, { fax: readHoneypot(event.currentTarget), formStartedAt });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && closeDemo()}>
      <Dialog.Portal>
        <Dialog.Overlay className="lead-overlay" />
        <Dialog.Content className="dq lead-dialog">
          <aside className="dq-side">
            <div>
              <div className="dq-kicker">ZillionxAI</div>
              <Dialog.Title asChild>
                <h2>{copy.title}</h2>
              </Dialog.Title>
            </div>
            <div className="dq-saving">
              <div>{copy.kicker}</div>
              <Dialog.Description asChild>
                <strong className="lead-dialog-copy">{copy.subtitle}</strong>
              </Dialog.Description>
            </div>
            <p className="lead-dialog-note">{labels.followUp}</p>
          </aside>
          <div className="dq-main">
            <div className="dq-top">
              <div className="dq-progress">
                <div>{status === "success" ? labels.received : labels.contactDetails}</div>
                <div className="dq-bar" aria-hidden="true">
                  <div style={{ width: status === "success" ? "100%" : "42%" }} />
                </div>
              </div>
              <Dialog.Close className="dq-close">{labels.close}</Dialog.Close>
            </div>

            {status === "success" ? (
              <div className="dq-form">
                <div className="dq-done">
                  <h3>{labels.successTitle}</h3>
                  <p>{labels.successBody}</p>
                  <button type="button" className="dq-next" onClick={closeDemo}>
                    {labels.close}
                  </button>
                </div>
              </div>
            ) : (
              <form className="dq-form lead-form" onSubmit={onSubmit} noValidate>
                <div aria-hidden="true" className="dq-hp">
                  <label htmlFor="d-fax">{labels.fax}</label>
                  <input id="d-fax" name="fax" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
                </div>
                <div className="dq-row">
                  <Field label={labels.name} error={errors.name}>
                    <input
                      value={form.name}
                      onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                      autoComplete="name"
                      aria-invalid={errors.name ? true : undefined}
                    />
                  </Field>
                  <Field label={labels.company} error={errors.company}>
                    <input
                      value={form.company}
                      onChange={(event) => setForm((current) => ({ ...current, company: event.target.value }))}
                      autoComplete="organization"
                      aria-invalid={errors.company ? true : undefined}
                    />
                  </Field>
                </div>
                <div className="dq-row">
                  <Field label={labels.email} error={errors.email}>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                      autoComplete="email"
                      aria-invalid={errors.email ? true : undefined}
                    />
                  </Field>
                  <Field label={labels.phone} error={errors.phone}>
                    <input
                      value={form.phone}
                      onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                      autoComplete="tel"
                      aria-invalid={errors.phone ? true : undefined}
                    />
                  </Field>
                </div>
                {isConnect ? null : (
                  <Field label={labels.product} error={errors.productSlug}>
                    <Select.Root
                      value={form.productSlug || undefined}
                      onValueChange={(value) => setForm((current) => ({ ...current, productSlug: value }))}
                    >
                      <Select.Trigger className="lead-select" aria-invalid={errors.productSlug ? true : undefined}>
                        <Select.Value placeholder={labels.selectProduct} />
                      </Select.Trigger>
                      <Select.Portal>
                        <Select.Content position="popper" sideOffset={6} className="lead-select-menu">
                          <Select.Viewport className="p-2">
                            <p className="lead-select-label">{labels.serviceLines}</p>
                            {labels.services.map((option) => (
                              <Select.Item key={option.slug} value={option.slug} className="lead-select-item">
                                <Select.ItemText>{option.name}</Select.ItemText>
                              </Select.Item>
                            ))}
                            <p className="lead-select-label">{labels.voiceAgents}</p>
                            {agents.map((agent) => (
                              <Select.Item key={agent.slug} value={agent.slug} className="lead-select-item">
                                <Select.ItemText>{agent.name}</Select.ItemText>
                              </Select.Item>
                            ))}
                            <p className="lead-select-label">{labels.applications}</p>
                            {products.map((product) => (
                              <Select.Item key={product.slug} value={product.slug} className="lead-select-item">
                                <Select.ItemText>{product.name}</Select.ItemText>
                              </Select.Item>
                            ))}
                          </Select.Viewport>
                        </Select.Content>
                      </Select.Portal>
                    </Select.Root>
                  </Field>
                )}
                <Field label={labels.message} error={errors.message}>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    aria-invalid={errors.message ? true : undefined}
                  />
                </Field>
                {status === "error" ? (
                  <p className="dq-error" role="alert">
                    {labels.sendError}
                  </p>
                ) : null}
                <div className="dq-actions lead-actions-end">
                  <button type="submit" className="dq-next" disabled={status === "submitting"}>
                    {status === "submitting" ? labels.sending : copy.title}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="dq-label">
      <span>{label}</span>
      {children}
      {error ? (
        <span className="lead-field-error" role="alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

export function intentFromSearch(value: string | null): DemoIntent {
  return value === "expert" ? "expert" : "demo";
}
