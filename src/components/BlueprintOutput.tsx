import { useState } from 'react';
import { ArrowRight, Check, Copy, Download, Loader2, RefreshCw } from 'lucide-react';
import type { PromptBlueprint, PromptConfig } from '../types/prompt';

interface BlueprintOutputProps {
  blueprint: PromptBlueprint | null;
  config: PromptConfig;
  sourceKind: 'template' | 'ai';
  isGenerating: boolean;
  isRefining: boolean;
  errorMessage: string | null;
  onRefine: (instruction: string) => void;
  onLoadBarberSample: () => void;
}

type OutputViewTab = 'prompt' | 'breakdown' | 'schema';

export function BlueprintOutput({
  blueprint,
  config,
  sourceKind,
  isGenerating,
  isRefining,
  errorMessage,
  onRefine,
  onLoadBarberSample,
}: BlueprintOutputProps) {
  const [activeOutputTab, setActiveOutputTab] = useState<OutputViewTab>('prompt');
  const [copied, setCopied] = useState(false);
  const [refineText, setRefineText] = useState('');

  const handleCopy = async () => {
    if (!blueprint) return;
    try {
      await navigator.clipboard.writeText(blueprint.masterPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = blueprint.masterPrompt;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!blueprint) return;
    const blob = new Blob([blueprint.masterPrompt], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const slug = blueprint.appTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    a.download = `${slug || 'prompt-aplikasi'}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleRefineSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = refineText.trim();
    if (!trimmed || isRefining) return;
    onRefine(trimmed);
    setRefineText('');
  };

  if (isGenerating) {
    return (
      <section
        aria-label="Memuat hasil prompt"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col gap-6"
      >
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <Loader2 className="w-5 h-5 text-blue-600 animate-spin shrink-0" />
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Sedang menyusun arsitektur prompt aplikasi...
            </h2>
            <p className="text-xs text-slate-500">
              {config.deepThinking
                ? 'Mode berpikir mendalam aktif: memetakan peran pengguna, tabel database, dan alur fitur.'
                : 'Menyusun struktur prompt siap pakai untuk kebutuhan Anda.'}
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-3 animate-pulse">
          <div className="h-5 w-2/3 bg-slate-200 rounded" />
          <div className="h-4 w-full bg-slate-100 rounded" />
          <div className="h-4 w-5/6 bg-slate-100 rounded" />
          <div className="h-64 w-full bg-slate-100 rounded-lg mt-2" />
        </div>
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section
        aria-label="Pesan kesalahan"
        className="bg-white border border-red-200 rounded-xl p-6 sm:p-7 flex flex-col gap-4"
      >
        <h2 className="text-base font-semibold text-red-700">Gagal Menyusun Prompt</h2>
        <p className="text-sm text-slate-700 leading-relaxed">{errorMessage}</p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onLoadBarberSample}
            className="px-4 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors"
          >
            Muat Ulang Contoh Prompt Barbershop
          </button>
        </div>
      </section>
    );
  }

  if (!blueprint) {
    return (
      <section
        aria-label="Hasil prompt kosong"
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6"
      >
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-semibold text-slate-900">2. Prompt Siap Pakai Akan Muncul di Sini</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Prompt yang baik bukan sekadar satu kalimat. Agar AI pembuat aplikasi tidak salah paham, prompt perlu
            memuat tiga hal penting:
          </p>
          <div className="grid grid-cols-1 gap-4 pt-2 border-t border-slate-100">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">01. Siapa Penggunanya & Tujuannya</h3>
              <p className="text-sm text-slate-600 mt-1">
                Memisahkan tampilan dan hak akses antara pelanggan, karyawan, dan pemilik usaha.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">02. Fitur Nyata & Rumus Perhitungannya</h3>
              <p className="text-sm text-slate-600 mt-1">
                Menjelaskan alur tombol, validasi jadwal, hingga rumus komisi atau laporan agar tidak jadi teks statis.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-900">03. Pilihan Kode, Database & Deploy</h3>
              <p className="text-sm text-slate-600 mt-1">
                Memastikan hasil kode sesuai kemampuan hosting Anda, seperti HTML/JS/CSS dengan Supabase dan GitHub.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onLoadBarberSample}
            className="px-4 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-900 hover:bg-slate-50 transition-colors"
          >
            Muat Templat Barbershop (Supabase + HTML/JS/CSS)
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Hasil Prompt Terstruktur"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col gap-5"
    >
      <div className="flex flex-col gap-3 pb-5 border-b border-slate-100">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-1 min-w-0 flex-1">
            <h2 className="text-xl font-bold text-slate-900 leading-snug">{blueprint.appTitle}</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{blueprint.summary}</p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Tersalin' : 'Salin Prompt'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownload}
              className="px-3.5 py-2 min-h-[40px] rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh .md</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
          <span>{sourceKind === 'template' ? 'Templat Siap Pakai' : 'Hasil Analisis AI'}</span>
          <span aria-hidden="true">·</span>
          <span>{config.techStack}</span>
          <span aria-hidden="true">·</span>
          <span>{config.database}</span>
          <span aria-hidden="true">·</span>
          <span>{config.deployTarget}</span>
          <span aria-hidden="true">·</span>
          <span>{blueprint.masterPrompt.length.toLocaleString('id-ID')} karakter</span>
        </div>
      </div>

      <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
        {(
          [
            { id: 'prompt', label: 'Prompt Lengkap' },
            { id: 'breakdown', label: 'Rincian Fitur & Halaman' },
            { id: 'schema', label: 'Data & Saran Penajam' },
          ] as { id: OutputViewTab; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveOutputTab(tab.id)}
            className={`px-3 py-1.5 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              activeOutputTab === tab.id
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeOutputTab === 'prompt' && (
        <div className="flex flex-col gap-3">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 sm:p-5 max-h-[540px] overflow-y-auto">
            <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-relaxed text-slate-800">
              {blueprint.masterPrompt}
            </pre>
          </div>
          <p className="text-xs text-slate-500">
            Tips: Klik tombol Salin Prompt di atas, lalu tempel langsung ke AI pembuat aplikasi pilihan Anda.
          </p>
        </div>
      )}

      {activeOutputTab === 'breakdown' && (
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Target Pengguna & Peran</h3>
            <ul className="space-y-1.5">
              {blueprint.targetUsers.map((user, idx) => (
                <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                  <span className="text-slate-400 tabular-nums shrink-0">{String(idx + 1).padStart(2, '0')}.</span>
                  <span>{user}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Daftar Fitur Inti</h3>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {blueprint.coreFeatures.map((feat, idx) => (
                <div key={idx} className="p-3.5">
                  <div className="text-sm font-medium text-slate-900">{feat.name}</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Struktur Halaman</h3>
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {blueprint.pages.map((page, idx) => (
                <div key={idx} className="p-3.5">
                  <div className="text-sm font-medium text-slate-900">{page.name}</div>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{page.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeOutputTab === 'schema' && (
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Struktur Data / Tabel Utama</h3>
            <ul className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {blueprint.dataEntities.map((entity, idx) => (
                <li key={idx} className="px-3.5 py-2.5 text-sm font-mono text-slate-700">
                  {entity}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h3 className="text-sm font-semibold text-slate-900 mb-2">Ide Peningkatan Sekali Klik</h3>
            <p className="text-xs text-slate-500 mb-3">
              Klik salah satu saran di bawah untuk menyuruh AI menambahkan detail tersebut ke dalam prompt Anda.
            </p>
            <div className="flex flex-col gap-2">
              {blueprint.refinementSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={isRefining}
                  onClick={() => onRefine(suggestion)}
                  className="w-full text-left px-3.5 py-2.5 min-h-[40px] rounded-lg border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-sm text-slate-800 transition-colors flex items-center justify-between gap-3 disabled:opacity-50"
                >
                  <span>{suggestion}</span>
                  <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="pt-4 border-t border-slate-200 flex flex-col gap-2.5">
        <label htmlFor="refine-input" className="text-xs font-semibold text-slate-800">
          Ingin ubah atau tambah fitur pada prompt ini?
        </label>
        <form onSubmit={handleRefineSubmit} className="flex flex-col sm:flex-row gap-2">
          <input
            id="refine-input"
            type="text"
            value={refineText}
            onChange={(e) => setRefineText(e.target.value)}
            placeholder="Misal: Tambahkan fitur upload foto model rambut & cetak struk kasir..."
            className="flex-1 h-10 rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          />
          <button
            type="submit"
            disabled={isRefining || !refineText.trim()}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 disabled:bg-slate-300 disabled:text-slate-500 transition-colors flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            {isRefining ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Memperbarui...</span>
              </>
            ) : (
              <>
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Perbarui Prompt</span>
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
