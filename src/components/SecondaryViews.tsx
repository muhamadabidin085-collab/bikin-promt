import { ArrowUpRight, Trash2 } from 'lucide-react';
import { STARTER_TEMPLATES } from '../data/templates';
import type { PromptHistoryItem, StarterTemplate } from '../types/prompt';

interface TemplatesViewProps {
  onUseTemplate: (template: StarterTemplate) => void;
}

export function TemplatesView({ onUseTemplate }: TemplatesViewProps) {
  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold text-slate-900">Templat Prompt Siap Pakai</h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
          Pilih contoh yang paling mendekati aplikasi impian Anda. Semua pengaturan bisa diubah kembali di halaman
          Perancang sebelum di-generate ulang.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {STARTER_TEMPLATES.map((tpl) => (
          <article
            key={tpl.id}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span>{tpl.category}</span>
                <span aria-hidden="true">·</span>
                <span>{tpl.config.techStack}</span>
                <span aria-hidden="true">·</span>
                <span>{tpl.config.database}</span>
              </div>
              <h2 className="text-lg font-semibold text-slate-900">{tpl.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{tpl.summary}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4">
              <span className="text-xs text-slate-500">Deploy: {tpl.config.deployTarget}</span>
              <button
                type="button"
                onClick={() => onUseTemplate(tpl)}
                className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
              >
                <span>Pakai Templat</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function GuideView() {
  const steps = [
    {
      num: '01.',
      title: 'Jelaskan Tujuan Usaha atau Masalahnya',
      body: 'Anda tidak perlu paham istilah pemrograman. Cukup tulis siapa yang memakai aplikasi (misalnya pelanggan dan karyawan barbershop) dan pekerjaan apa yang ingin dipermudah (booking, absensi, laporan, gaji).',
    },
    {
      num: '02.',
      title: 'Tentukan Stack, Database & Tempat Deploy',
      body: 'Jika Anda ingin memakai HTML, CSS, dan JavaScript biasa dengan database Supabase dan hosting gratis di GitHub Pages, pilih opsi tersebut di formulir agar AI tidak membuatkan kode framework yang rumit.',
    },
    {
      num: '03.',
      title: 'Salin Prompt & Tempel ke AI Pembuat Aplikasi',
      body: 'Setelah prompt jadi, tekan Salin Prompt. Tempelkan langsung ke AI builder (seperti Google AI Studio, Cursor, atau ChatGPT) agar kode HTML, JS, CSS, dan file SQL Supabase dibuatkan secara lengkap.',
    },
    {
      num: '04.',
      title: 'Jalankan Skema SQL Supabase & Upload ke GitHub',
      body: 'Salin skema tabel SQL ke menu SQL Editor di dashboard Supabase Anda, masukkan Project URL dan Anon Key ke file konfigurasi, lalu unggah file proyek ke repositori GitHub dan aktifkan GitHub Pages.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold text-slate-900">Panduan Membuat Aplikasi dari Prompt</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Alur sederhana untuk pemula dari ide mentah sampai aplikasi online di GitHub dengan database Supabase.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
        {steps.map((step) => (
          <div key={step.num} className="p-6 flex flex-col sm:flex-row gap-3 sm:gap-6">
            <div className="font-mono text-sm font-semibold text-blue-600 tabular-nums shrink-0">{step.num}</div>
            <div className="flex flex-col gap-1.5">
              <h2 className="text-base font-semibold text-slate-900">{step.title}</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{step.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HistoryViewProps {
  items: PromptHistoryItem[];
  onLoadHistory: (item: PromptHistoryItem) => void;
  onDeleteHistory: (id: string) => void;
  onGoBuilder: () => void;
}

export function HistoryView({ items, onLoadHistory, onDeleteHistory, onGoBuilder }: HistoryViewProps) {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-bold text-slate-900">Riwayat Prompt Tersimpan</h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Prompt yang Anda hasilkan atau perbarui otomatis tersimpan di browser ini agar mudah dibuka kembali.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col items-start gap-4">
          <h2 className="text-base font-semibold text-slate-900">Belum ada riwayat prompt</h2>
          <p className="text-sm text-slate-600">
            Saat Anda membuat atau memperbarui prompt dengan AI, hasilnya akan otomatis masuk ke daftar ini.
          </p>
          <button
            type="button"
            onClick={onGoBuilder}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Buka Perancang Prompt
          </button>
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
          {items.map((item) => {
            const formattedDate = new Date(item.createdAt).toLocaleString('id-ID', {
              dateStyle: 'medium',
              timeStyle: 'short',
            });
            return (
              <div key={item.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1 min-w-0">
                  <h2 className="text-base font-semibold text-slate-900 truncate">{item.blueprint.appTitle}</h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                    <span>{formattedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.config.techStack}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.config.database}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onLoadHistory(item)}
                    className="px-3.5 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    Buka Prompt
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteHistory(item.id)}
                    aria-label={`Hapus ${item.blueprint.appTitle}`}
                    className="p-2 min-h-[40px] min-w-[40px] rounded-lg border border-slate-200 text-slate-500 hover:text-red-600 hover:border-red-200 transition-colors flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
