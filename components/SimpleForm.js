"use client";

import { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";

/**
 * Generic form. `fields` is an array of:
 * { name, label, type: "text" | "email" | "tel" | "textarea" | "select", options?, required? }
 */
export default function SimpleForm({ endpoint, fields, submitLabel = "Versturen" }) {
  const [values, setValues] = useState({});
  const [status, setStatus] = useState("idle"); // idle | loading | success | error

  function update(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues({});
    } catch (err) {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-gold/40 bg-gold-light/20 p-8 flex items-start gap-4">
        <CheckCircle2 className="text-gold-dark shrink-0" size={24} />
        <div>
          <p className="font-serif text-xl text-forest">Bedankt voor je aanmelding</p>
          <p className="mt-2 text-ink/70">
            We hebben je gegevens ontvangen en nemen zo snel mogelijk contact met je op.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {fields.map((field) => (
        <div key={field.name}>
          <label htmlFor={field.name} className="block text-sm text-forest font-medium mb-2">
            {field.label}
            {field.required && <span className="text-gold-dark"> *</span>}
          </label>

          {field.type === "textarea" ? (
            <textarea
              id={field.name}
              name={field.name}
              required={field.required}
              rows={5}
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
              className="w-full border border-forest/25 px-4 py-3 text-ink placeholder:text-ink/40 focus:border-gold"
            />
          ) : field.type === "select" ? (
            <select
              id={field.name}
              name={field.name}
              required={field.required}
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
              className="w-full border border-forest/25 px-4 py-3 text-ink focus:border-gold"
            >
              <option value="" disabled>
                Maak een keuze
              </option>
              {field.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || "text"}
              required={field.required}
              value={values[field.name] || ""}
              onChange={(e) => update(field.name, e.target.value)}
              className="w-full border border-forest/25 px-4 py-3 text-ink placeholder:text-ink/40 focus:border-gold"
            />
          )}
        </div>
      ))}

      {status === "error" && (
        <p className="text-sm text-red-700">
          Er ging iets mis bij het versturen. Probeer het nogmaals of mail naar
          info@de3ekerstdag.nl.
        </p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-gold w-full sm:w-auto">
        {status === "loading" && <Loader2 className="animate-spin" size={18} />}
        {submitLabel}
      </button>
    </form>
  );
}
