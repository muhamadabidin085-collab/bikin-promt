import { Check, Loader2, Sparkles } from 'lucide-react';
import {
  DATABASE_OPTIONS,
  DEPLOY_OPTIONS,
  DESIGN_STYLE_OPTIONS,
  FEATURE_OPTIONS,
  PLATFORM_OPTIONS,
  TECH_STACK_OPTIONS,
} from '../data/templates';
import type { ComplexityLevel, OutputLanguage, PromptConfig } from '../types/prompt';

interface PromptFormProps {
  config: PromptConfig;
  onChange: (next: PromptConfig) => void;
  onSubmit: () => void;
  isGenerating: boolean;
}

export function PromptForm({ config, onChange, onSubmit, isGenerating }: PromptFormProps) {
  const toggleFeature = (feature: string) => {
    const exists = config.selectedFeatures.includes(feature);
    const nextFeatures = exists
      ? config.selectedFeatures.filter((item) => item !== feature)
      : [...config.selectedFeatures, feature];
    onChange({ ...config, selectedFeatures: nextFeatures });
  };

  return (
    <section
      aria-label="Formulir Perancang Prompt"
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 flex flex-col gap-6"
    >
      <div className="flex flex-col gap-1.5 pb-5 border-b border-slate-100">
        <h2 className="text-lg font-semibold text-slate-900">1. Ceritakan Ide Aplikasi Anda</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tulis dengan bahasa sehari-hari. Jelaskan siapa yang memakai dan apa tujuan utamanya, lalu biarkan AI
          menyusun struktur prompt teknisnya.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="idea-input" className="text-sm font-medium text-slate-900">
          Deskripsi Kebutuhan & Tujuan Aplikasi
        </label>
        <textarea
          id="idea-input"
          rows={6}
          value={config.idea}
          onChange={(e) => onChange({ ...config, idea: e.target.value })}
          placeholder="Contoh: Saya ingin buat aplikasi barbershop untuk pelanggan lihat harga dan booking, serta karyawan bisa absen, catat laporan, atur promo, dan hitung gaji otomatis..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 leading-relaxed resize-y"
        />
        <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
          <span>Semakin spesifik peran dan tujuannya, semakin akurat hasilnya</span>
          <span>{config.idea.trim().length} karakter</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="tech-stack" className="text-sm font-medium text-slate-900">
            Kode / Stack Teknologi
          </label>
          <select
            id="tech-stack"
            value={config.techStack}
            onChange={(e) => onChange({ ...config, techStack: e.target.value })}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {TECH_STACK_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="database-select" className="text-sm font-medium text-slate-900">
            Database Penyimpanan
          </label>
          <select
            id="database-select"
            value={config.database}
            onChange={(e) => onChange({ ...config, database: e.target.value })}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {DATABASE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="deploy-select" className="text-sm font-medium text-slate-900">
            Target Deploy
          </label>
          <select
            id="deploy-select"
            value={config.deployTarget}
            onChange={(e) => onChange({ ...config, deployTarget: e.target.value })}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {DEPLOY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="style-select" className="text-sm font-medium text-slate-900">
            Gaya Tampilan
          </label>
          <select
            id="style-select"
            value={config.designStyle}
            onChange={(e) => onChange({ ...config, designStyle: e.target.value })}
            className="h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
          >
            {DESIGN_STYLE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
        <span className="text-sm font-medium text-slate-900">Jenis Platform</span>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {PLATFORM_OPTIONS.map((platform) => {
            const active = config.platform === platform;
            return (
              <button
                key={platform}
                type="button"
                onClick={() => onChange({ ...config, platform })}
                className={`px-3 py-2 min-h-[40px] rounded-lg border text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50 hover:border-slate-300'
                }`}
              >
                {platform}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2 pt-2 border-t border-slate-100">
        <span className="text-sm font-medium text-slate-900">Fitur Tambahan yang Dibutuhkan</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {FEATURE_OPTIONS.map((feature) => {
            const selected = config.selectedFeatures.includes(feature);
            return (
              <button
                key={feature}
                type="button"
                onClick={() => toggleFeature(feature)}
                aria-pressed={selected}
                className={`flex items-center gap-2.5 px-3 py-2 min-h-[40px] rounded-lg border text-left text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  selected
                    ? 'bg-blue-50/70 border-blue-600 text-slate-900'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded flex items-center justify-center shrink-0 border ${
                    selected ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300 bg-white'
                  }`}
                >
                  {selected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                </span>
                <span className="truncate">{feature}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-900">Bahasa Hasil Prompt</span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { value: 'id', label: 'Indonesia' },
                { value: 'en', label: 'Inggris' },
                { value: 'bilingual', label: 'Campuran' },
              ] as { value: OutputLanguage; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...config, outputLanguage: opt.value })}
                className={`py-1.5 px-2 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  config.outputLanguage === opt.value
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="text-sm font-medium text-slate-900">Kedalaman Spesifikasi</span>
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
            {(
              [
                { value: 'simple', label: 'Ringkas' },
                { value: 'standard', label: 'Standar' },
                { value: 'complete', label: 'Lengkap' },
              ] as { value: ComplexityLevel; label: string }[]
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange({ ...config, complexity: opt.value })}
                className={`py-1.5 px-2 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  config.complexity === opt.value
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2 border-t border-slate-100">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-900">Mode Berpikir Mendalam (High Thinking)</span>
          <span className="text-xs text-slate-500">
            AI menganalisis skema tabel, role akses, dan celah alur lebih teliti sebelum menulis prompt.
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={config.deepThinking}
          onClick={() => onChange({ ...config, deepThinking: !config.deepThinking })}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${
            config.deepThinking ? 'bg-blue-600' : 'bg-slate-300'
          }`}
        >
          <span className="sr-only">Aktifkan mode berpikir mendalam</span>
          <span
            className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
              config.deepThinking ? 'translate-x-5' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      <button
        type="button"
        disabled={isGenerating || config.idea.trim().length < 5}
        onClick={onSubmit}
        className="w-full min-h-[46px] px-6 py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Sedang Merancang Prompt...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            <span>Buatkan Prompt dengan AI</span>
          </>
        )}
      </button>
    </section>
  );
}
