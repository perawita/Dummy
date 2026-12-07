import React, { useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ExternalLink,
  AlertCircle,
  CheckCircle2,
  X,
  Send,
  ChevronDown,
  Check,
  Instagram,
  Globe,
} from 'lucide-react';
import { COMPANY_INFO, buildWhatsAppUrl } from '../data/company';
import { CONTRACTOR_SERVICES } from '../data/services';

interface PartnershipAndContactSectionProps {
  preselectedSubject: string;
}

type FormMode = 'kerjasama' | 'kontak';

export const PartnershipAndContactSection: React.FC<
  PartnershipAndContactSectionProps
> = ({ preselectedSubject }) => {
  const [mode, setMode] = useState<FormMode>('kerjasama');
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [topic, setTopic] = useState(
    preselectedSubject || CONTRACTOR_SERVICES[0].name
  );
  const [topicDropdownOpen, setTopicDropdownOpen] = useState(false);
  const topicDropdownRef = useRef<HTMLDivElement | null>(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [validationAlert, setValidationAlert] = useState<{
    title: string;
    message: string;
    fieldId: string;
  } | null>(null);

  const alertRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    if (preselectedSubject) {
      setTopic(preselectedSubject);
    }
  }, [preselectedSubject]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (
        topicDropdownRef.current &&
        !topicDropdownRef.current.contains(e.target as Node)
      ) {
        setTopicDropdownOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setTopicDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  useEffect(() => {
    const dialog = alertRef.current;
    if (!dialog) return;
    if (validationAlert) {
      if (!dialog.open) dialog.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      if (dialog.open) dialog.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [validationAlert]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) {
      nextErrors.name = 'Nama pengirim wajib diisi.';
    }
    if (!phoneOrEmail.trim() || phoneOrEmail.trim().length < 5) {
      nextErrors.contact = 'Masukkan nomor WhatsApp atau email yang dapat dihubungi.';
    }
    if (!message.trim()) {
      nextErrors.message = 'Tuliskan ringkasan kebutuhan atau pesan Anda.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmittedNotice(null);
      if (nextErrors.name) {
        setValidationAlert({
          title: 'Nama belum diisi',
          message: nextErrors.name,
          fieldId: 'knu-name',
        });
      } else if (nextErrors.contact) {
        setValidationAlert({
          title: 'Kontak belum lengkap',
          message: nextErrors.contact,
          fieldId: 'knu-contact',
        });
      } else if (nextErrors.message) {
        setValidationAlert({
          title: 'Pesan belum diisi',
          message: nextErrors.message,
          fieldId: 'knu-message',
        });
      }
      return;
    }

    setErrors({});
    setSubmittedNotice(
      mode === 'kerjasama'
        ? 'Simulasi pengajuan kerja sama berhasil divalidasi. Anda juga dapat langsung mengirimkannya via WhatsApp.'
        : 'Simulasi pesan kontak berhasil divalidasi. Tim kami siap merespons melalui WhatsApp atau email resmi.'
    );
  };

  const formattedWaMessage = [
    `Halo ${COMPANY_INFO.name},`,
    mode === 'kerjasama'
      ? 'Saya ingin mengajukan permohonan kerja sama.'
      : 'Saya ingin menghubungi perusahaan untuk informasi lebih lanjut.',
    '',
    `Nama: ${name.trim() || '-'}`,
    `Instansi/Perusahaan: ${organization.trim() || '-'}`,
    `Kontak: ${phoneOrEmail.trim() || '-'}`,
    `Topik/Bidang: ${topic}`,
    `Pesan: ${message.trim() || '-'}`,
  ].join('\n');

  return (
    <section
      id="kerjasama"
      className="border-t border-[#102438]/10 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Row 1: Balanced Equal-Height Partnership Info & Interactive Form */}
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Kerja Sama & Alur */}
          <div className="flex flex-col justify-between rounded-lg border border-[#102438]/12 bg-[#F4F6F8] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#102438]">
                Kerja Sama &amp; Kemitraan
              </h2>
              <p className="mt-2.5 text-sm leading-[1.6] text-[#667085] sm:text-base">
                {COMPANY_INFO.partnership.summary}
              </p>

              <div className="mt-6 space-y-3">
                {COMPANY_INFO.partnership.types.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg border border-[#102438]/10 bg-white p-4"
                  >
                    <h3 className="text-sm font-extrabold text-[#102438]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#667085]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border-t border-[#102438]/10 pt-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#102438]">
                Alur Pengajuan Kerja Sama
              </h3>
              <ol className="mt-3 space-y-2.5 text-xs text-[#202832] sm:text-sm">
                {COMPANY_INFO.partnership.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#F28C28]">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Right Column: Interactive Partnership / Contact Form */}
          <div className="flex flex-col overflow-hidden rounded-lg border border-[#102438]/15 bg-white lg:col-span-7">
            <div className="h-1 w-full bg-[#F28C28]" />

            <div className="p-5 sm:p-8">
              {/* Mode Switcher Tabs */}
              <div className="flex flex-wrap gap-2 border-b border-[#102438]/10 pb-4">
                <button
                  type="button"
                  onClick={() => {
                    setMode('kerjasama');
                    setSubmittedNotice(null);
                  }}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                    mode === 'kerjasama'
                      ? 'bg-[#102438] text-white'
                      : 'bg-[#F4F6F8] text-[#202832] hover:bg-[#102438]/10'
                  }`}
                >
                  Formulir Pengajuan Kerja Sama
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('kontak');
                    setSubmittedNotice(null);
                  }}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-bold transition cursor-pointer sm:text-sm ${
                    mode === 'kontak'
                      ? 'bg-[#102438] text-white'
                      : 'bg-[#F4F6F8] text-[#202832] hover:bg-[#102438]/10'
                  }`}
                >
                  Formulir Kontak Umum
                </button>
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="knu-name"
                      className="block text-xs font-bold text-[#102438]"
                    >
                      Nama Lengkap *
                    </label>
                    <input
                      id="knu-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setErrors((prev) => ({ ...prev, name: '' }));
                      }}
                      placeholder="Nama Anda"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#102438]/20 bg-[#F4F6F8]/60 px-3.5 py-2 text-sm text-[#202832] focus:border-[#102438] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102438]/15"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="knu-org"
                      className="block text-xs font-bold text-[#102438]"
                    >
                      Perusahaan / Instansi (Opsional)
                    </label>
                    <input
                      id="knu-org"
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Nama perusahaan atau instansi"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#102438]/20 bg-[#F4F6F8]/60 px-3.5 py-2 text-sm text-[#202832] focus:border-[#102438] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102438]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="knu-contact"
                      className="block text-xs font-bold text-[#102438]"
                    >
                      No. WhatsApp / Email *
                    </label>
                    <input
                      id="knu-contact"
                      type="text"
                      value={phoneOrEmail}
                      onChange={(e) => {
                        setPhoneOrEmail(e.target.value);
                        setErrors((prev) => ({ ...prev, contact: '' }));
                      }}
                      placeholder="0812-xxxx-xxxx atau email"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-[#102438]/20 bg-[#F4F6F8]/60 px-3.5 py-2 text-sm text-[#202832] focus:border-[#102438] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102438]/15"
                    />
                    {errors.contact && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.contact}
                      </p>
                    )}
                  </div>

                  <div ref={topicDropdownRef} className="relative">
                    <span className="block text-xs font-bold text-[#102438]">
                      Bidang Layanan / Topik
                    </span>
                    <button
                      type="button"
                      onClick={() => setTopicDropdownOpen((prev) => !prev)}
                      aria-expanded={topicDropdownOpen}
                      className={`mt-1.5 flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-left text-sm font-semibold text-[#202832] transition cursor-pointer ${
                        topicDropdownOpen
                          ? 'border-[#102438] bg-white ring-2 ring-[#102438]/15'
                          : 'border-[#102438]/20 bg-[#F4F6F8]/60 hover:border-[#102438]'
                      }`}
                    >
                      <span className="truncate">{topic}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#667085] transition-transform duration-200 ${
                          topicDropdownOpen ? 'rotate-180 text-[#F28C28]' : ''
                        }`}
                      />
                    </button>

                    {topicDropdownOpen && (
                      <div className="custom-scrollbar absolute left-0 right-0 z-30 mt-1.5 max-h-64 overflow-y-auto rounded-lg border border-[#102438]/15 bg-white p-1.5 shadow-xl">
                        {[
                          ...CONTRACTOR_SERVICES.map((s) => s.name),
                          'Kemitraan Subkontraktor / Material',
                          'Informasi Perusahaan / Lainnya',
                        ].map((optionName) => {
                          const isSelected = topic === optionName;
                          return (
                            <button
                              key={optionName}
                              type="button"
                              onClick={() => {
                                setTopic(optionName);
                                setTopicDropdownOpen(false);
                              }}
                              className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition cursor-pointer ${
                                isSelected
                                  ? 'bg-[#F4F6F8] font-bold text-[#102438]'
                                  : 'text-[#202832] hover:bg-[#F4F6F8]/70'
                              }`}
                            >
                              <span className="truncate">{optionName}</span>
                              {isSelected && (
                                <Check className="h-4 w-4 shrink-0 text-[#F28C28]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="knu-message"
                    className="block text-xs font-bold text-[#102438]"
                  >
                    {mode === 'kerjasama'
                      ? 'Ringkasan Rencana Kerja Sama / Proyek *'
                      : 'Pesan / Pertanyaan Anda *'}
                  </label>
                  <textarea
                    id="knu-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setErrors((prev) => ({ ...prev, message: '' }));
                    }}
                    placeholder={
                      mode === 'kerjasama'
                        ? 'Jelaskan lokasi proyek, jenis pekerjaan, atau bentuk kemitraan yang diajukan...'
                        : 'Tuliskan pertanyaan atau kebutuhan konsultasi Anda...'
                    }
                    className="mt-1.5 w-full resize-none rounded-lg border border-[#102438]/20 bg-[#F4F6F8]/60 px-3.5 py-2.5 text-sm text-[#202832] focus:border-[#102438] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#102438]/15"
                  />
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {[
                      'Mohon penjadwalan survei lapangan',
                      'Permintaan penawaran / RAB awal',
                      'Permintaan Company Profile resmi',
                    ].map((chip) => (
                      <button
                        key={chip}
                        type="button"
                        onClick={() => {
                          setMessage((prev) => {
                            const t = prev.trim();
                            if (!t) return chip;
                            if (t.includes(chip)) return prev;
                            return `${t}. ${chip}`;
                          });
                          setErrors((prev) => ({ ...prev, message: '' }));
                        }}
                        className="rounded-md border border-[#102438]/15 bg-[#F4F6F8] px-2.5 py-1 text-[11px] font-semibold text-[#667085] transition hover:border-[#F28C28] hover:text-[#102438] cursor-pointer"
                      >
                        + {chip}
                      </button>
                    ))}
                  </div>
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-red-600">
                      {errors.message}
                    </p>
                  )}
                </div>

                {submittedNotice && (
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
                    <p className="flex items-center gap-2 font-bold">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      <span>{submittedNotice}</span>
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={buildWhatsAppUrl(formattedWaMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#102438] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#0B1929]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#F28C28]" />
                        <span>Lanjutkan via WhatsApp</span>
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          `${mode === 'kerjasama' ? 'Pengajuan Kerja Sama' : 'Pertanyaan'}: ${topic}`
                        )}&body=${encodeURIComponent(formattedWaMessage)}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#102438]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#102438] hover:bg-[#F4F6F8]"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>Kirim via Email</span>
                      </a>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                  <button
                    type="submit"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#F28C28] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#D97719] cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {mode === 'kerjasama'
                        ? 'Ajukan Kerja Sama'
                        : 'Kirim Pesan'}
                    </span>
                  </button>
                </div>

                <p className="text-[11px] text-[#667085]">
                  * Pada tahap mockup ini, pengiriman formulir disimulasikan di sisi frontend tanpa penyimpanan server.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Row 2: Full-Width Balanced Kontak & Lokasi Card */}
        <div
          id="kontak"
          className="mt-8 grid overflow-hidden rounded-lg border border-[#102438]/12 bg-[#F4F6F8] md:grid-cols-12"
        >
          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
            <div>
              <h3 className="text-2xl font-extrabold text-[#102438]">
                Kontak &amp; Lokasi Kantor
              </h3>
              <p className="mt-1.5 text-sm text-[#667085]">
                Kunjungi kantor operasional kami atau hubungi langsung via WhatsApp untuk penjadwalan survei.
              </p>

              <ul className="mt-5 space-y-3.5 text-xs text-[#202832] sm:text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F28C28]" />
                  <span>{COMPANY_INFO.address}</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a
                    href={buildWhatsAppUrl(
                      `Halo ${COMPANY_INFO.brandName}, saya ingin konsultasi layanan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#102438] hover:text-[#F28C28]"
                  >
                    {COMPANY_INFO.whatsappDisplay} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a
                    href={COMPANY_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#102438] hover:text-[#F28C28]"
                  >
                    {COMPANY_INFO.instagramHandle}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Globe className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <a
                    href={COMPANY_INFO.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#102438] hover:text-[#F28C28]"
                  >
                    {COMPANY_INFO.websiteDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-[#F28C28]" />
                  <span>{COMPANY_INFO.operationalHours}</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <a
                href={buildWhatsAppUrl(
                  `Halo ${COMPANY_INFO.brandName}, saya ingin menghubungi tim terkait layanan/kerja sama.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#102438] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0B1929]"
              >
                <MessageCircle className="h-4 w-4 text-[#F28C28]" />
                <span>Chat WhatsApp</span>
              </a>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border border-[#102438]/20 bg-white px-4 py-2 text-xs font-bold text-[#102438] transition hover:border-[#F28C28]"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="h-3.5 w-3.5 text-[#F28C28]" />
              </a>
            </div>
          </div>

          <div className="min-h-[280px] border-t border-[#102438]/12 bg-white md:col-span-7 md:border-l md:border-t-0">
            <iframe
              title={`Peta Lokasi ${COMPANY_INFO.brandName}`}
              src={COMPANY_INFO.googleMapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[280px] w-full border-0"
            />
          </div>
        </div>
      </div>

      {/* Left-Aligned Validation Modal */}
      <dialog
        ref={alertRef}
        onClose={() => setValidationAlert(null)}
        onClick={(e) => {
          if (e.target === alertRef.current) setValidationAlert(null);
        }}
        className="custom-scrollbar m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-xl border border-[#102438]/15 bg-white p-0 text-[#202832] shadow-2xl"
      >
        {validationAlert && (
          <div className="border-l-4 border-[#F28C28] p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <AlertCircle className="h-5 w-5 shrink-0 text-[#F28C28]" />
                <h3 className="text-lg font-extrabold text-[#102438]">
                  {validationAlert.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setValidationAlert(null)}
                aria-label="Tutup peringatan"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#667085] hover:bg-[#F4F6F8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102438] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2.5 pl-7 text-sm leading-relaxed text-[#667085]">
              {validationAlert.message}
            </p>

            <div className="mt-6 flex items-center justify-end gap-2.5 border-t border-[#102438]/10 pt-4">
              <button
                type="button"
                onClick={() => setValidationAlert(null)}
                className="min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold text-[#667085] hover:bg-[#F4F6F8] cursor-pointer"
              >
                Tutup
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = validationAlert.fieldId;
                  setValidationAlert(null);
                  document.getElementById(id)?.focus();
                }}
                className="min-h-[40px] rounded-lg bg-[#102438] px-5 py-2 text-sm font-bold text-white hover:bg-[#0B1929] cursor-pointer"
              >
                Lengkapi Sekarang
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};
