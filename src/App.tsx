import { useEffect, useState } from 'react';
import { BlueprintOutput } from './components/BlueprintOutput';
import { PromptForm } from './components/PromptForm';
import { GuideView, HistoryView, TemplatesView } from './components/SecondaryViews';
import { TopBar } from './components/TopBar';
import { BARBER_DEFAULT_CONFIG, BARBER_INITIAL_BLUEPRINT } from './data/templates';
import type {
  PromptBlueprint,
  PromptConfig,
  PromptHistoryItem,
  StarterTemplate,
  WorkspaceTab,
} from './types/prompt';

const HISTORY_STORAGE_KEY = 'rancangprompt_history_v1';

const EMPTY_CONFIG: PromptConfig = {
  idea: '',
  platform: 'Web App',
  techStack: 'HTML, CSS & JavaScript (Vanilla)',
  database: 'Supabase',
  deployTarget: 'GitHub Pages / GitHub',
  designStyle: 'Minimalis Terang',
  outputLanguage: 'id',
  selectedFeatures: [],
  complexity: 'standard',
  deepThinking: true,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('builder');
  const [config, setConfig] = useState<PromptConfig>(BARBER_DEFAULT_CONFIG);
  const [blueprint, setBlueprint] = useState<PromptBlueprint | null>(BARBER_INITIAL_BLUEPRINT);
  const [sourceKind, setSourceKind] = useState<'template' | 'ai'>('template');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [history, setHistory] = useState<PromptHistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as PromptHistoryItem[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [history]);

  const saveToHistory = (nextConfig: PromptConfig, nextBlueprint: PromptBlueprint, source: 'ai' | 'template') => {
    const entry: PromptHistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      source,
      config: nextConfig,
      blueprint: nextBlueprint,
    };
    setHistory((prev) => [entry, ...prev].slice(0, 20));
  };

  const handleGenerate = async () => {
    if (isGenerating || config.idea.trim().length < 5) return;
    setIsGenerating(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/prompts/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal menyusun prompt aplikasi.');
      }

      const generated = data.blueprint as PromptBlueprint;
      setBlueprint(generated);
      setSourceKind('ai');
      saveToHistory(config, generated, 'ai');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Terjadi gangguan jaringan saat menghubungi server.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRefine = async (instruction: string) => {
    if (!blueprint || isRefining) return;
    setIsRefining(true);
    setErrorMessage(null);

    try {
      const res = await fetch('/api/prompts/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentResult: blueprint,
          instruction,
          outputLanguage: config.outputLanguage,
          deepThinking: config.deepThinking,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal memperbarui prompt aplikasi.');
      }

      const refined = data.blueprint as PromptBlueprint;
      setBlueprint(refined);
      setSourceKind('ai');
      saveToHistory(config, refined, 'ai');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'Terjadi gangguan jaringan saat memperbarui prompt.');
    } finally {
      setIsRefining(false);
    }
  };

  const handleResetForm = () => {
    setConfig(EMPTY_CONFIG);
    setBlueprint(null);
    setErrorMessage(null);
    setSourceKind('ai');
    setActiveTab('builder');
  };

  const handleLoadBarberSample = () => {
    setConfig(BARBER_DEFAULT_CONFIG);
    setBlueprint(BARBER_INITIAL_BLUEPRINT);
    setSourceKind('template');
    setErrorMessage(null);
    setActiveTab('builder');
  };

  const handleUseTemplate = (template: StarterTemplate) => {
    setConfig(template.config);
    setBlueprint(template.initialBlueprint ?? null);
    setSourceKind('template');
    setErrorMessage(null);
    setActiveTab('builder');
  };

  const handleLoadHistory = (item: PromptHistoryItem) => {
    setConfig(item.config);
    setBlueprint(item.blueprint);
    setSourceKind(item.source);
    setErrorMessage(null);
    setActiveTab('builder');
  };

  const handleDeleteHistory = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        historyCount={history.length}
        onResetForm={handleResetForm}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-8 py-8">
        {activeTab === 'builder' && (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
              <div className="max-w-2xl">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                  Ubah Ide Jadi Prompt Aplikasi Siap Pakai
                </h1>
                <p className="text-sm sm:text-base text-slate-600 mt-1.5 leading-relaxed">
                  Tidak perlu bingung menyusun instruksi teknis. Pilih stack, database, dan ceritakan kebutuhan usaha
                  Anda agar AI menyusun spesifikasi lengkap yang siap disalin.
                </p>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
                <span>Prompt aktif saat ini:</span>
                <button
                  type="button"
                  onClick={handleLoadBarberSample}
                  className="font-medium text-slate-900 underline underline-offset-4 hover:text-blue-600 transition-colors whitespace-nowrap"
                >
                  Templat Barbershop (Supabase + HTML/JS/CSS)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5">
                <PromptForm
                  config={config}
                  onChange={setConfig}
                  onSubmit={handleGenerate}
                  isGenerating={isGenerating}
                />
              </div>
              <div className="lg:col-span-7">
                <BlueprintOutput
                  blueprint={blueprint}
                  config={config}
                  sourceKind={sourceKind}
                  isGenerating={isGenerating}
                  isRefining={isRefining}
                  errorMessage={errorMessage}
                  onRefine={handleRefine}
                  onLoadBarberSample={handleLoadBarberSample}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'templates' && <TemplatesView onUseTemplate={handleUseTemplate} />}
        {activeTab === 'guide' && <GuideView />}
        {activeTab === 'history' && (
          <HistoryView
            items={history}
            onLoadHistory={handleLoadHistory}
            onDeleteHistory={handleDeleteHistory}
            onGoBuilder={() => setActiveTab('builder')}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-auto">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>RancangPrompt — Studio Perancang Prompt Aplikasi</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setActiveTab('templates')}
              className="hover:text-slate-900 transition-colors"
            >
              Templat
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('guide')}
              className="hover:text-slate-900 transition-colors"
            >
              Panduan Deploy GitHub & Supabase
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
