"use client";
import { motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { grades, programs, ui, waLink } from "@/lib/content";
import { useLang } from "@/lib/lang";

export default function Enquiry() {
  const { tr } = useLang();
  const [errors, setErrors] = useState<Record<string, "required" | "badPhone">>({});
  const [link, setLink] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const next: typeof errors = {};
    for (const k of ["student", "parent", "grade", "phone"]) if (!v[k]?.trim()) next[k] = "required";
    const digits = v.phone.replace(/[\s-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0)/, "");
    if (!next.phone && !/^[6-9]\d{9}$/.test(digits)) next.phone = "badPhone";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      setLink("");
      (form.elements.namedItem(first) as HTMLElement).focus();
      return;
    }
    const lines = [
      "Hello Stylish English Academy, I have an admission enquiry.",
      `Student: ${v.student.trim()}`,
      `Parent/Guardian: ${v.parent.trim()}`,
      `Class: ${v.grade}`,
      `Phone: ${v.phone.trim()}`,
      v.program && `Program: ${v.program}`,
      v.shift && `Shift: ${v.shift}`,
      v.message?.trim() && `Message: ${v.message.trim()}`,
    ].filter(Boolean);
    const url = waLink(lines.join("\n"));
    setLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const field = (name: string, label: string, control: (a: object) => React.ReactNode, req = false, cols = "col-12 col-md-6") => (
    <div className={cols}>
      <label htmlFor={name} className="mb-1 block font-semibold">
        {label}{req && <span className="text-pencil" aria-hidden="true"> *</span>}
      </label>
      {control({ id: name, name, className: "field", required: req, "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined })}
      {errors[name] && <p id={`${name}-error`} className="m-0 text-sm font-semibold text-pencil">{tr(ui[errors[name]])}</p>}
    </div>
  );

  const select = (options: { value: string; label: string }[]) => (a: object) => (
    <select {...a} defaultValue="">
      <option value="">{tr(ui.select)}</option>
      {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );

  return (
    <form id="enquiry" onSubmit={submit} noValidate className="sheet p-5 md:p-8">
      <h3 className="text-2xl!">{tr(ui.formTitle)}</h3>
      <p>{tr(ui.formNote)}</p>
      <div className="row g-3">
        {field("student", tr(ui.student), (a) => <input {...a} autoComplete="off" />, true)}
        {field("parent", tr(ui.parent), (a) => <input {...a} autoComplete="name" />, true)}
        {field("grade", tr(ui.grade), select(grades.map((g) => ({ value: g, label: g }))), true)}
        {field("phone", tr(ui.phoneNo), (a) => <input {...a} type="tel" autoComplete="tel" placeholder="+91 XXXXX XXXXX" />, true)}
        {field("program", tr(ui.program), select(programs.map((p) => ({ value: p.title.en, label: tr(p.title) }))))}
        {field("shift", tr(ui.shift), select([{ value: "5:30 PM - 7:00 PM", label: tr(ui.shift1) }, { value: "7:00 PM - 8:30 PM", label: tr(ui.shift2) }]))}
        {field("message", tr(ui.message), (a) => <textarea {...a} rows={3} />, false, "col-12")}
      </div>
      <button type="submit" className="btn btn-red mt-5 w-full">{tr(ui.send)}</button>
      <div role="status">
        {link && (
          <motion.p initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mb-0 mt-4 text-center font-semibold">
            {tr(ui.opened)} <a href={link} target="_blank" rel="noopener noreferrer" className="underline">{tr(ui.openAgain)}</a>
          </motion.p>
        )}
      </div>
    </form>
  );
}
