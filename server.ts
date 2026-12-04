import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { GenerateContentResponse } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const promptBlueprintSchema = {
  type: Type.OBJECT,
  properties: {
    appTitle: {
      type: Type.STRING,
      description: 'Nama atau judul aplikasi yang ringkas dan jelas.',
    },
    summary: {
      type: Type.STRING,
      description: 'Ringkasan singkat 1-2 kalimat dalam Bahasa Indonesia mengenai tujuan aplikasi.',
    },
    masterPrompt: {
      type: Type.STRING,
      description:
        'Prompt lengkap siap pakai (copy-paste) untuk diberikan ke AI pembuat aplikasi. Harus terstruktur rapi dengan bagian tujuan, pengguna, fitur inti, alur halaman, aturan UI/UX, struktur data, dan detail fungsional.',
    },
    targetUsers: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Daftar target pengguna aplikasi dalam Bahasa Indonesia.',
    },
    coreFeatures: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          description: { type: Type.STRING },
        },
        required: ['name', 'description'],
      },
      description: 'Daftar fitur inti aplikasi beserta penjelasan singkat dalam Bahasa Indonesia.',
    },
    pages: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          purpose: { type: Type.STRING },
        },
        required: ['name', 'purpose'],
      },
      description: 'Daftar halaman atau tampilan utama beserta fungsinya dalam Bahasa Indonesia.',
    },
    dataEntities: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'Entitas data utama yang perlu disimpan atau dikelola aplikasi dalam Bahasa Indonesia.',
    },
    refinementSuggestions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        '3 saran peningkatan spesifik dalam Bahasa Indonesia yang dapat diklik pengguna untuk mempertajam prompt.',
    },
  },
  required: [
    'appTitle',
    'summary',
    'masterPrompt',
    'targetUsers',
    'coreFeatures',
    'pages',
    'dataEntities',
    'refinementSuggestions',
  ],
};

async function callGeminiWithRetry(
  params: Parameters<typeof ai.models.generateContent>[0],
  retries = 2
): Promise<GenerateContentResponse> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      lastError = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isRetryable =
        msg.includes('503') ||
        msg.includes('500') ||
        msg.includes('UNAVAILABLE') ||
        msg.includes('fetch failed');
      if (!isRetryable || attempt === retries) {
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('API_KEY_INVALID') || raw.includes('PERMISSION_DENIED') || raw.includes('403')) {
    return {
      status: 403,
      message: 'API key Gemini belum valid atau belum dipilih. Silakan periksa API key di panel Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'Kuota permintaan Gemini sedang penuh. Tunggu beberapa saat lalu coba lagi.',
    };
  }
  if (raw.includes('NOT_FOUND') || raw.includes('404')) {
    return {
      status: 404,
      message: 'Model Gemini yang diminta tidak tersedia saat ini. Silakan coba kembali.',
    };
  }
  return {
    status: 500,
    message: 'Terjadi kendala saat menyusun prompt dengan AI. Silakan coba lagi.',
  };
}

interface GenerateBody {
  idea?: string;
  platform?: string;
  techStack?: string;
  database?: string;
  deployTarget?: string;
  designStyle?: string;
  outputLanguage?: 'id' | 'en' | 'bilingual';
  selectedFeatures?: string[];
  complexity?: 'simple' | 'standard' | 'complete';
  deepThinking?: boolean;
}

interface RefineBody {
  currentResult?: Record<string, unknown>;
  instruction?: string;
  outputLanguage?: 'id' | 'en' | 'bilingual';
  deepThinking?: boolean;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/prompts/generate', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY belum tersedia di server. Silakan atur di panel Settings > Secrets.',
        });
        return;
      }

      const body = (req.body ?? {}) as GenerateBody;
      const idea = typeof body.idea === 'string' ? body.idea.trim() : '';

      if (!idea || idea.length < 5) {
        res.status(400).json({
          error: 'Ceritakan ide aplikasi Anda minimal beberapa kata agar AI bisa menyusun prompt yang tepat.',
        });
        return;
      }

      const platform = body.platform || 'Web App';
      const techStack = body.techStack || 'HTML, CSS, dan JavaScript (Vanilla)';
      const database = body.database || 'Supabase';
      const deployTarget = body.deployTarget || 'GitHub Pages / GitHub';
      const designStyle = body.designStyle || 'Minimalis Terang';
      const outputLanguage = body.outputLanguage || 'id';
      const selectedFeatures = Array.isArray(body.selectedFeatures) ? body.selectedFeatures : [];
      const complexity = body.complexity || 'standard';
      const deepThinking = body.deepThinking !== false;

      const languageDirective =
        outputLanguage === 'en'
          ? 'Tulis field `masterPrompt` sepenuhnya dalam Bahasa Inggris yang presisi dan langsung dipahami oleh AI App Builder (seperti Google AI Studio, Lovable, Bolt, atau Cursor), sementara field penjelasan lainnya tetap dalam Bahasa Indonesia yang mudah dipahami pengguna.'
          : outputLanguage === 'bilingual'
            ? 'Tulis field `masterPrompt` dalam Bahasa Inggris teknis yang jelas dengan catatan konteks istilah lokal dalam tanda kurung bila relevan, sementara field penjelasan lainnya dalam Bahasa Indonesia.'
            : 'Tulis field `masterPrompt` dan seluruh field lainnya dalam Bahasa Indonesia yang rapi, terstruktur, tegas, dan tidak ambigu.';

      const complexityDirective =
        complexity === 'simple'
          ? 'Buat cakupan MVP yang ringkas, fokus pada 1 alur inti paling penting agar cepat jadi dan mudah dipakai pemula.'
          : complexity === 'complete'
            ? 'Buat spesifikasi aplikasi yang sangat matang: sertakan manajemen state, validasi input, skenario error/empty state, skema tabel database rinci, aturan keamanan/RLS bila memakai Supabase, dan alur pengguna lengkap.'
            : 'Buat spesifikasi aplikasi yang seimbang, siap produksi, dengan fitur inti lengkap tanpa bertele-tele.';

      const systemInstruction = `Anda adalah Arsitek Produk & Prompt Engineer senior yang ahli membantu orang awam mengubah ide aplikasi sederhana menjadi prompt pembuatan aplikasi yang sangat jelas, terstruktur, dan langsung bisa dipakai (copy-paste) di AI app builder atau coding assistant.

Aturan ketat penyusunan masterPrompt:
1. ${languageDirective}
2. ${complexityDirective}
3. Wajib mematuhi pilihan stack teknologi, database, dan target deploy pengguna secara eksplisit (misal jika pengguna memilih HTML/JS/CSS + Supabase + GitHub, pastikan prompt menginstruksikan struktur file statis HTML/CSS/JS tanpa framework berat jika tidak diminta, integrasi Supabase JS client + skema tabel SQL + RLS dasar, serta kesiapan deploy ke GitHub Pages).
4. Pastikan masterPrompt memiliki bagian yang terorganisir jelas menggunakan markdown heading atau poin bernomor:
   - Ringkasan & Tujuan Aplikasi
   - Stack Teknologi, Database & Target Deploy
   - Target Pengguna & Role (misal: Pelanggan, Karyawan/Barber, Admin/Owner)
   - Halaman & Navigasi Utama
   - Fitur Fungsional Detail (hindari kata umum seperti "buat fitur lengkap", jelaskan aksi nyata tombol, input, perhitungan otomatis, filter, dan outputnya)
   - Skema Database & Relasi Data (sebutkan tabel dan kolom penting secara konkret)
   - Aturan Desain Antarmuka (UI/UX), Responsivitas Mobile-Desktop, dan Penanganan State (Empty, Loading, Error)
   - Keamanan & Kesiapan Deploy
5. Jangan masukkan pembukaan basa-basi seperti "Berikut adalah prompt Anda:" di dalam \`masterPrompt\`. \`masterPrompt\` harus langsung berupa instruksi siap tempel.
6. Gunakan Bahasa Indonesia yang natural dan ramah untuk semua field ringkasan, fitur, halaman, dan saran penajaman.`;

      const userPrompt = `Ide Mentah Pengguna:
"""
${idea}
"""

Spesifikasi Teknis & Preferensi:
- Platform Target: ${platform}
- Bahasa / Stack Kode: ${techStack}
- Database: ${database}
- Target Deploy: ${deployTarget}
- Gaya Tampilan: ${designStyle}
- Fitur Tambahan yang Dipilih: ${selectedFeatures.length > 0 ? selectedFeatures.join(', ') : 'Tidak ada pilihan khusus (tentukan yang paling relevan dengan ide)'}
- Tingkat Kedalaman Spesifikasi: ${complexity}

Analisis seluruh kebutuhan pengguna (termasuk alur tersembunyi, perhitungan, laporan, dan role pengguna), lalu susun blueprint dan masterPrompt yang siap langsung ditempel ke AI builder.`;

      const response = await callGeminiWithRetry({
        model: MODEL_NAME,
        contents: userPrompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: promptBlueprintSchema,
          thinkingConfig: {
            thinkingLevel: deepThinking ? ThinkingLevel.HIGH : ThinkingLevel.LOW,
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AI tidak mengembalikan hasil. Silakan coba jalankan ulang.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ blueprint: parsed });
    } catch (err) {
      console.error('Error generating prompt blueprint:', err);
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/prompts/refine', async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY belum tersedia di server. Silakan atur di panel Settings > Secrets.',
        });
        return;
      }

      const body = (req.body ?? {}) as RefineBody;
      const instruction = typeof body.instruction === 'string' ? body.instruction.trim() : '';
      const currentResult = body.currentResult;
      const outputLanguage = body.outputLanguage || 'id';
      const deepThinking = body.deepThinking !== false;

      if (!currentResult || !instruction) {
        res.status(400).json({
          error: 'Masukkan instruksi perubahan agar AI dapat memperbarui prompt Anda.',
        });
        return;
      }

      const languageDirective =
        outputLanguage === 'en'
          ? 'Pertahankan `masterPrompt` dalam Bahasa Inggris yang tajam dan siap pakai.'
          : outputLanguage === 'bilingual'
            ? 'Pertahankan `masterPrompt` dalam Bahasa Inggris teknis dengan catatan konteks lokal.'
            : 'Pertahankan `masterPrompt` dalam Bahasa Indonesia yang jelas, terstruktur, dan siap pakai.';

      const response = await callGeminiWithRetry({
        model: MODEL_NAME,
        contents: `Berikut adalah blueprint prompt aplikasi saat ini:
${JSON.stringify(currentResult, null, 2)}

Permintaan Pembaruan dari Pengguna:
"""
${instruction}
"""

Perbarui seluruh bagian yang terdampak (termasuk masterPrompt, coreFeatures, pages, dataEntities, dan 3 refinementSuggestions baru yang relevan setelah pembaruan ini). ${languageDirective} Jangan hilangkan fitur bagus yang sudah ada kecuali diminta menghapusnya.`,
        config: {
          systemInstruction:
            'Anda adalah Arsitek Produk & Prompt Engineer senior. Perbarui blueprint prompt aplikasi secara konsisten berdasarkan masukan pengguna tanpa basa-basi pembuka di dalam masterPrompt.',
          responseMimeType: 'application/json',
          responseSchema: promptBlueprintSchema,
          thinkingConfig: {
            thinkingLevel: deepThinking ? ThinkingLevel.HIGH : ThinkingLevel.LOW,
          },
        },
      });

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'AI tidak mengembalikan pembaruan. Silakan coba lagi.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      res.json({ blueprint: parsed });
    } catch (err) {
      console.error('Error refining prompt blueprint:', err);
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
