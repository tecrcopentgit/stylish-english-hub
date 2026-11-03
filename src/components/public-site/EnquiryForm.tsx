
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  CheckCircle,
  AlertCircle,
  Loader2,
  User,
  GraduationCap,
  Phone,
  BookOpen,
  Clock,
  MessageSquare,
  Sparkles,
  UserRound,
} from 'lucide-react';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { useLanguage } from '@/contexts/LanguageContext';
import { academyData } from '@/data/academyData';

// WhatsApp number in international format without +
const WHATSAPP_NUMBER = '919566180862';

const enquirySchema = z.object({
  studentName: z.string().min(1, 'Student name is required'),
  parentName: z.string().min(1, 'Parent name is required'),
  className: z.string().min(1, 'Class is required'),
  phone: z.string().min(10, 'Valid phone number is required').max(15),
  program: z.string().optional(),
  shift: z.string().optional(),
  message: z.string().optional(),
});

type EnquiryFormData = z.infer<typeof enquirySchema>;

const classOptions = [
  'LKG',
  'UKG',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
];

export default function EnquiryForm() {
  const { language, t } = useLanguage();

  const [status, setStatus] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquirySchema),
  });

  const inputClass = (hasError = false) =>
    `w-full rounded-xl border ${
      hasError
        ? 'border-red-400/70 focus:border-red-400'
        : 'border-white/10 focus:border-violet-400/70'
    } bg-[#0b1020]/70 px-4 py-3.5 text-sm text-white placeholder:text-slate-500 outline-none transition-all duration-300 focus:bg-violet-500/[0.04] focus:ring-4 focus:ring-violet-500/10`;

  const labelClass =
    'mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-200';

  const getErrorMessage = (field: keyof EnquiryFormData) => {
    const error = errors[field];
    if (!error) return null;

    const validationMessages = t.enquiry.validation;

    switch (field) {
      case 'studentName':
        return validationMessages.studentNameRequired;

      case 'parentName':
        return validationMessages.parentNameRequired;

      case 'className':
        return validationMessages.gradeRequired;

      case 'phone':
        return error.type === 'too_small'
          ? validationMessages.phoneRequired
          : validationMessages.phoneInvalid;

      default:
        return error.message;
    }
  };

  const buildWhatsAppMessage = (data: EnquiryFormData) => {
    const programLabel = data.program
      ? academyData.programs.find((p) => p.id === data.program)?.title[
          language
        ]
      : '';

    const shiftLabel = data.shift
      ? academyData.schedule.shifts.find((s) => s.id === data.shift)?.time
      : '';

    const lines = [
      '*New Admission Enquiry*',
      `*Student Name:* ${data.studentName}`,
      `*Parent Name:* ${data.parentName}`,
      `*Class/Grade:* ${data.className}`,
      `*Phone:* ${data.phone}`,
      programLabel ? `*Program:* ${programLabel}` : '',
      shiftLabel ? `*Preferred Shift:* ${shiftLabel}` : '',
      data.message ? `*Message:* ${data.message}` : '',
    ].filter(Boolean);

    return lines.join('\n');
  };

  const onSubmit = async (data: EnquiryFormData) => {
    setStatus('loading');

    try {
      const message = buildWhatsAppMessage(data);
      const encodedMessage = encodeURIComponent(message);

      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      setStatus('success');
      reset();

      setTimeout(() => setStatus('idle'), 5000);
    } catch {
      setStatus('error');

      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <section
      id="enquiry"
      className="relative overflow-hidden bg-[#0b1020] py-24 sm:py-28"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.12),transparent_45%)]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-300">
            <Sparkles className="h-4 w-4" />
            <span>
              {language === 'ta'
                ? 'உங்கள் எதிர்காலத்தைத் தொடங்குங்கள்'
                : 'Take the First Step Towards Success'}
            </span>
          </div>

          <h2 className="mb-5 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {t.enquiry.heading}
            <span className="mt-2 block bg-gradient-to-r from-violet-400 via-purple-300 to-indigo-400 bg-clip-text text-transparent">
              {language === 'ta' ? 'சேர்க்கை விசாரணை' : 'Join Our Academy'}
            </span>
          </h2>

          <p className="mx-auto max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            {language === 'ta'
              ? 'உங்கள் விவரங்களைப் பதிவு செய்யுங்கள். எங்கள் குழு உங்களைத் தொடர்பு கொள்ளும்.'
              : 'Fill in your details and take the next step in your learning journey. Our team will be happy to assist you.'}
          </p>

          <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-violet-500 to-purple-400" />
        </motion.div>

        {/* Form container */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mx-auto max-w-3xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8 lg:p-10">

            {/* Card glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-[100px]" />

            {/* Form top section */}
            <div className="relative mb-8 flex items-center gap-4 border-b border-white/10 pb-7">
              <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-500 shadow-lg shadow-violet-500/20">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-white sm:text-xl">
                  {language === 'ta'
                    ? 'மாணவர் சேர்க்கை விவரங்கள்'
                    : 'Student Admission Details'}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {language === 'ta'
                    ? 'கீழே உள்ள விவரங்களை நிரப்பவும்'
                    : 'Please complete the form below'}
                </p>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                /* Success state */
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="relative py-14 text-center"
                >
                  <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-500/10">
                    <CheckCircle className="h-10 w-10 text-emerald-400" />
                  </div>

                  <h3 className="mb-3 text-2xl font-bold text-white">
                    {language === 'ta'
                      ? 'விசாரணை தயாராக உள்ளது!'
                      : 'Enquiry Prepared Successfully!'}
                  </h3>

                  <p className="mx-auto max-w-md leading-7 text-slate-400">
                    {t.enquiry.success}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300">
                    <MessageSquare className="h-4 w-4" />
                    {language === 'ta'
                      ? 'WhatsApp-இல் செய்தியை அனுப்புங்கள்'
                      : 'Complete sending your message in WhatsApp'}
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  className="relative space-y-6"
                >
                  {/* Student and parent names */}
                  <div className="grid gap-6 sm:grid-cols-2">

                    {/* Student name */}
                    <div>
                      <label htmlFor="studentName" className={labelClass}>
                        <User className="h-4 w-4 text-violet-400" />
                        {t.enquiry.studentName}
                        <span className="text-red-400">*</span>
                      </label>

                      <input
                        type="text"
                        id="studentName"
                        {...register('studentName')}
                        className={inputClass(!!errors.studentName)}
                        placeholder={t.enquiry.studentName}
                        aria-invalid={!!errors.studentName}
                      />

                      {errors.studentName && (
                        <p className="mt-2 text-xs text-red-400">
                          {getErrorMessage('studentName')}
                        </p>
                      )}
                    </div>

                    {/* Parent name */}
                    <div>
                      <label htmlFor="parentName" className={labelClass}>
                        <UserRound className="h-4 w-4 text-violet-400" />
                        {t.enquiry.parentName}
                        <span className="text-red-400">*</span>
                      </label>

                      <input
                        type="text"
                        id="parentName"
                        {...register('parentName')}
                        className={inputClass(!!errors.parentName)}
                        placeholder={t.enquiry.parentName}
                        aria-invalid={!!errors.parentName}
                      />

                      {errors.parentName && (
                        <p className="mt-2 text-xs text-red-400">
                          {getErrorMessage('parentName')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Grade and phone */}
                  <div className="grid gap-6 sm:grid-cols-2">

                    {/* Grade */}
                    <div>
                      <label htmlFor="className" className={labelClass}>
                        <GraduationCap className="h-4 w-4 text-violet-400" />
                        {t.enquiry.grade}
                        <span className="text-red-400">*</span>
                      </label>

                      <select
                        id="className"
                        {...register('className')}
                        className={inputClass(!!errors.className)}
                        aria-invalid={!!errors.className}
                      >
                        <option value="" className="bg-[#111827]">
                          {t.enquiry.selectGrade}
                        </option>

                        {classOptions.map((cls) => (
                          <option
                            key={cls}
                            value={cls}
                            className="bg-[#111827] text-white"
                          >
                            {cls}
                          </option>
                        ))}
                      </select>

                      {errors.className && (
                        <p className="mt-2 text-xs text-red-400">
                          {getErrorMessage('className')}
                        </p>
                      )}
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        <Phone className="h-4 w-4 text-violet-400" />
                        {t.enquiry.phone}
                        <span className="text-red-400">*</span>
                      </label>

                      <input
                        type="tel"
                        id="phone"
                        {...register('phone')}
                        className={inputClass(!!errors.phone)}
                        placeholder="+91 XXXXX XXXXX"
                        aria-invalid={!!errors.phone}
                      />

                      {errors.phone && (
                        <p className="mt-2 text-xs text-red-400">
                          {getErrorMessage('phone')}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Program and shift */}
                  <div className="grid gap-6 sm:grid-cols-2">

                    {/* Program */}
                    <div>
                      <label htmlFor="program" className={labelClass}>
                        <BookOpen className="h-4 w-4 text-violet-400" />
                        {t.enquiry.program}
                      </label>

                      <select
                        id="program"
                        {...register('program')}
                        className={inputClass()}
                      >
                        <option value="" className="bg-[#111827]">
                          {t.enquiry.selectProgram}
                        </option>

                        {academyData.programs.map((program) => (
                          <option
                            key={program.id}
                            value={program.id}
                            className="bg-[#111827] text-white"
                          >
                            {program.title[language]}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Shift */}
                    <div>
                      <label htmlFor="shift" className={labelClass}>
                        <Clock className="h-4 w-4 text-violet-400" />
                        {t.enquiry.shift}
                      </label>

                      <select
                        id="shift"
                        {...register('shift')}
                        className={inputClass()}
                      >
                        <option value="" className="bg-[#111827]">
                          {t.enquiry.selectShift}
                        </option>

                        {academyData.schedule.shifts.map((shift) => (
                          <option
                            key={shift.id}
                            value={shift.id}
                            className="bg-[#111827] text-white"
                          >
                            {shift.time}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className={labelClass}>
                      <MessageSquare className="h-4 w-4 text-violet-400" />
                      {t.enquiry.message}
                    </label>

                    <textarea
                      id="message"
                      {...register('message')}
                      rows={4}
                      className={`${inputClass()} resize-none`}
                      placeholder={t.enquiry.message}
                    />
                  </div>

                  {/* Error message */}
                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center gap-3 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-red-300"
                    >
                      <AlertCircle className="h-5 w-5 flex-shrink-0" />
                      <p className="text-sm">{t.enquiry.error}</p>
                    </motion.div>
                  )}

                  {/* Submit button */}
                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={status !== 'loading' ? { scale: 1.01 } : {}}
                    whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                    className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 px-6 py-4 font-semibold text-white shadow-lg shadow-violet-900/30 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" />
                        {t.enquiry.submitting}
                      </>
                    ) : (
                      <>
                        <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                        {t.enquiry.submit}
                      </>
                    )}
                  </motion.button>

                  {/* Form footer */}
                  <p className="text-center text-xs leading-6 text-slate-500">
                    {language === 'ta'
                      ? 'உங்கள் விவரங்கள் WhatsApp மூலம் எங்கள் அகாடமிக்கு அனுப்பப்படும்.'
                      : 'Your enquiry details will be prepared and opened in WhatsApp for you to send.'}
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom note */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3 text-center"
          >
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <CheckCircle className="h-4 w-4 text-emerald-400" />
              {language === 'ta'
                ? 'எளிய சேர்க்கை விசாரணை'
                : 'Simple admission enquiry'}
            </div>

            <span className="hidden h-1 w-1 rounded-full bg-slate-600 sm:block" />

            <div className="flex items-center gap-2 text-sm text-slate-400">
              <MessageSquare className="h-4 w-4 text-green-400" />
              WhatsApp Integration
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
