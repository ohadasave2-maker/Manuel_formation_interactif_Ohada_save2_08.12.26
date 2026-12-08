import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

export type ToolboxCiaSwitchKey = 'recordCours' | 'recordQcm' | 'recordExamenBlanc';

export type ToolboxCiaSettings = Record<ToolboxCiaSwitchKey, boolean>;

export const DEFAULT_TOOLBOX_CIA_SETTINGS: ToolboxCiaSettings = {
  recordCours: true,
  recordQcm: true,
  recordExamenBlanc: true,
};

export interface CiaCoursSessionLog {
  id: string;
  entryId: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  viewCount: number;
  recordedAt: string;
}

export interface CiaQcmSessionLog {
  id: string;
  qcmId: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  qcmCode: string;
  isCorrect: boolean;
  correctCount: number;
  wrongCount: number;
  correctRate: number;
  wrongRate: number;
  recordedAt: string;
}

export interface CiaExamenBlancQuestionResult {
  qcmId: string;
  qcmCode: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  isCorrect: boolean;
}

export interface CiaExamenBlancSessionLog {
  id: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  mode: 'examen' | 'entrainement';
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  correctRate: number;
  wrongRate: number;
  sessionTimeSec: number;
  recordedAt: string;
  questionResults: CiaExamenBlancQuestionResult[];
}

export interface CiaToolboxTelemetryState {
  coursLogs: CiaCoursSessionLog[];
  qcmLogs: CiaQcmSessionLog[];
  examenBlancLogs: CiaExamenBlancSessionLog[];
}

const EMPTY_TELEMETRY: CiaToolboxTelemetryState = {
  coursLogs: [],
  qcmLogs: [],
  examenBlancLogs: [],
};

const SETTINGS_STORAGE_KEY = 'eaudit_toolbox_cia_settings_v1';
const TELEMETRY_STORAGE_KEY = 'eaudit_toolbox_cia_telemetry_v1';

function loadSettings(): ToolboxCiaSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_TOOLBOX_CIA_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<ToolboxCiaSettings>;
    return {
      recordCours:
        typeof parsed.recordCours === 'boolean'
          ? parsed.recordCours
          : DEFAULT_TOOLBOX_CIA_SETTINGS.recordCours,
      recordQcm:
        typeof parsed.recordQcm === 'boolean'
          ? parsed.recordQcm
          : DEFAULT_TOOLBOX_CIA_SETTINGS.recordQcm,
      recordExamenBlanc:
        typeof parsed.recordExamenBlanc === 'boolean'
          ? parsed.recordExamenBlanc
          : DEFAULT_TOOLBOX_CIA_SETTINGS.recordExamenBlanc,
    };
  } catch {
    return DEFAULT_TOOLBOX_CIA_SETTINGS;
  }
}

function loadTelemetry(): CiaToolboxTelemetryState {
  try {
    const raw = window.localStorage.getItem(TELEMETRY_STORAGE_KEY);
    if (!raw) return EMPTY_TELEMETRY;
    const parsed = JSON.parse(raw) as Partial<CiaToolboxTelemetryState>;
    return {
      coursLogs: Array.isArray(parsed.coursLogs) ? parsed.coursLogs : [],
      qcmLogs: Array.isArray(parsed.qcmLogs) ? parsed.qcmLogs : [],
      examenBlancLogs: Array.isArray(parsed.examenBlancLogs) ? parsed.examenBlancLogs : [],
    };
  } catch {
    return EMPTY_TELEMETRY;
  }
}

export interface CiaAggregatedMetrics {
  coursViewsCount: number;
  uniqueCoursCount: number;
  qcmAnsweredCount: number;
  qcmCorrectCount: number;
  qcmWrongCount: number;
  qcmCorrectRate: number;
  qcmWrongRate: number;
  examSessionsCount: number;
  examQuestionsAnswered: number;
  examCorrectCount: number;
  examWrongCount: number;
  examCorrectRate: number;
  examWrongRate: number;
  examTotalTimeSec: number;
  examAvgTimeSec: number;
}

export interface CiaPartieMetricRow {
  partie: string;
  coursCount: number;
  qcmAnswered: number;
  qcmCorrect: number;
  qcmWrong: number;
  qcmCorrectRate: number;
  examSessions: number;
  examAnswered: number;
  examCorrect: number;
  examWrong: number;
  examCorrectRate: number;
  examTimeSec: number;
}

export interface CiaChapterMetricRow {
  key: string;
  partie: string;
  section: string;
  chapitre: string;
  coursCount: number;
  qcmAnswered: number;
  qcmCorrect: number;
  qcmWrong: number;
  qcmCorrectRate: number;
  examAnswered: number;
  examCorrect: number;
  examWrong: number;
  examCorrectRate: number;
  combinedAnswered: number;
  combinedCorrect: number;
  combinedWrong: number;
  combinedCorrectRate: number;
  combinedWrongRate: number;
  lastActivityAt: string;
}

interface RecordCoursInput {
  entryId: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
}

interface RecordQcmInput {
  qcmId: string;
  qcmCode: string;
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  isCorrect: boolean;
}

interface RecordExamenBlancInput {
  partie: string;
  section: string;
  chapitre: string;
  titre: string;
  mode: 'examen' | 'entrainement';
  totalQuestions: number;
  answeredCount: number;
  correctCount: number;
  wrongCount: number;
  sessionTimeSec: number;
  questionResults: CiaExamenBlancQuestionResult[];
}

interface CiaToolboxContextValue {
  settings: ToolboxCiaSettings;
  toggleSetting: (key: ToolboxCiaSwitchKey) => void;
  setSetting: (key: ToolboxCiaSwitchKey, enabled: boolean) => void;
  setAllSettings: (enabled: boolean) => void;
  telemetry: CiaToolboxTelemetryState;
  aggregated: CiaAggregatedMetrics;
  partieRows: CiaPartieMetricRow[];
  chapterRows: CiaChapterMetricRow[];
  recordCoursView: (input: RecordCoursInput) => void;
  recordQcmAttempt: (input: RecordQcmInput) => void;
  recordExamenBlancSession: (input: RecordExamenBlancInput) => CiaExamenBlancSessionLog | null;
  clearTelemetry: () => void;
  exportTelemetryJson: () => void;
  exportTelemetryCsv: () => void;
}

const CiaToolboxContext = createContext<CiaToolboxContextValue | null>(null);

function calcRate(part: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((part / total) * 1000) / 10;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeCsvCell(val: string | number | boolean): string {
  const str = String(val);
  if (/[",;\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function CiaToolboxProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<ToolboxCiaSettings>(() => loadSettings());
  const [telemetry, setTelemetry] = useState<CiaToolboxTelemetryState>(() => loadTelemetry());

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(TELEMETRY_STORAGE_KEY, JSON.stringify(telemetry));
    } catch {
      // Ignore storage errors
    }
  }, [telemetry]);

  const toggleSetting = useCallback((key: ToolboxCiaSwitchKey) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  const setSetting = useCallback((key: ToolboxCiaSwitchKey, enabled: boolean) => {
    setSettings((prev) => ({ ...prev, [key]: enabled }));
  }, []);

  const setAllSettings = useCallback((enabled: boolean) => {
    setSettings({
      recordCours: enabled,
      recordQcm: enabled,
      recordExamenBlanc: enabled,
    });
  }, []);

  const recordCoursView = useCallback(
    (input: RecordCoursInput) => {
      if (!settings.recordCours) return;
      const now = new Date().toISOString();
      setTelemetry((prev) => {
        const idx = prev.coursLogs.findIndex((c) => c.entryId === input.entryId);
        if (idx >= 0) {
          const existing = prev.coursLogs[idx];
          const updated: CiaCoursSessionLog = {
            ...existing,
            partie: input.partie,
            section: input.section,
            chapitre: input.chapitre,
            titre: input.titre,
            viewCount: existing.viewCount + 1,
            recordedAt: now,
          };
          const next = [updated, ...prev.coursLogs.filter((_, i) => i !== idx)];
          return { ...prev, coursLogs: next };
        }
        const created: CiaCoursSessionLog = {
          id: `cours-${input.entryId}-${Date.now()}`,
          entryId: input.entryId,
          partie: input.partie,
          section: input.section,
          chapitre: input.chapitre,
          titre: input.titre,
          viewCount: 1,
          recordedAt: now,
        };
        return { ...prev, coursLogs: [created, ...prev.coursLogs] };
      });
    },
    [settings.recordCours]
  );

  const recordQcmAttempt = useCallback(
    (input: RecordQcmInput) => {
      if (!settings.recordQcm) return;
      const now = new Date().toISOString();
      setTelemetry((prev) => {
        const correctCount = input.isCorrect ? 1 : 0;
        const wrongCount = input.isCorrect ? 0 : 1;
        const entry: CiaQcmSessionLog = {
          id: `qcm-${input.qcmId}`,
          qcmId: input.qcmId,
          partie: input.partie,
          section: input.section,
          chapitre: input.chapitre,
          titre: input.titre,
          qcmCode: input.qcmCode,
          isCorrect: input.isCorrect,
          correctCount,
          wrongCount,
          correctRate: input.isCorrect ? 100 : 0,
          wrongRate: input.isCorrect ? 0 : 100,
          recordedAt: now,
        };
        const remaining = prev.qcmLogs.filter((q) => q.qcmId !== input.qcmId);
        return { ...prev, qcmLogs: [entry, ...remaining] };
      });
    },
    [settings.recordQcm]
  );

  const recordExamenBlancSession = useCallback(
    (input: RecordExamenBlancInput): CiaExamenBlancSessionLog | null => {
      if (!settings.recordExamenBlanc) return null;
      const now = new Date().toISOString();
      const base = Math.max(input.answeredCount, 0);
      const sessionLog: CiaExamenBlancSessionLog = {
        id: `eb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        partie: input.partie,
        section: input.section,
        chapitre: input.chapitre,
        titre: input.titre,
        mode: input.mode,
        totalQuestions: input.totalQuestions,
        answeredCount: input.answeredCount,
        correctCount: input.correctCount,
        wrongCount: input.wrongCount,
        correctRate: calcRate(input.correctCount, base),
        wrongRate: calcRate(input.wrongCount, base),
        sessionTimeSec: Math.max(0, Math.round(input.sessionTimeSec)),
        recordedAt: now,
        questionResults: input.questionResults,
      };
      setTelemetry((prev) => ({
        ...prev,
        examenBlancLogs: [sessionLog, ...prev.examenBlancLogs],
      }));
      return sessionLog;
    },
    [settings.recordExamenBlanc]
  );

  const clearTelemetry = useCallback(() => {
    setTelemetry(EMPTY_TELEMETRY);
  }, []);

  const aggregated = useMemo<CiaAggregatedMetrics>(() => {
    const coursViewsCount = telemetry.coursLogs.reduce((s, c) => s + c.viewCount, 0);
    const uniqueCoursCount = telemetry.coursLogs.length;

    const qcmAnsweredCount = telemetry.qcmLogs.length;
    const qcmCorrectCount = telemetry.qcmLogs.filter((q) => q.isCorrect).length;
    const qcmWrongCount = qcmAnsweredCount - qcmCorrectCount;

    const examSessionsCount = telemetry.examenBlancLogs.length;
    const examQuestionsAnswered = telemetry.examenBlancLogs.reduce(
      (s, e) => s + e.answeredCount,
      0
    );
    const examCorrectCount = telemetry.examenBlancLogs.reduce(
      (s, e) => s + e.correctCount,
      0
    );
    const examWrongCount = telemetry.examenBlancLogs.reduce((s, e) => s + e.wrongCount, 0);
    const examTotalTimeSec = telemetry.examenBlancLogs.reduce(
      (s, e) => s + e.sessionTimeSec,
      0
    );

    return {
      coursViewsCount,
      uniqueCoursCount,
      qcmAnsweredCount,
      qcmCorrectCount,
      qcmWrongCount,
      qcmCorrectRate: calcRate(qcmCorrectCount, qcmAnsweredCount),
      qcmWrongRate: calcRate(qcmWrongCount, qcmAnsweredCount),
      examSessionsCount,
      examQuestionsAnswered,
      examCorrectCount,
      examWrongCount,
      examCorrectRate: calcRate(examCorrectCount, examQuestionsAnswered),
      examWrongRate: calcRate(examWrongCount, examQuestionsAnswered),
      examTotalTimeSec,
      examAvgTimeSec:
        examSessionsCount > 0 ? Math.round(examTotalTimeSec / examSessionsCount) : 0,
    };
  }, [telemetry]);

  const partieRows = useMemo<CiaPartieMetricRow[]>(() => {
    const parts = ['Partie 1', 'Partie 2', 'Partie 3'];
    return parts.map((partie) => {
      const cours = telemetry.coursLogs.filter((c) => c.partie === partie);
      const qcms = telemetry.qcmLogs.filter((q) => q.partie === partie);
      const exams = telemetry.examenBlancLogs.filter((e) => e.partie === partie);

      const qcmCorrect = qcms.filter((q) => q.isCorrect).length;
      const qcmWrong = qcms.length - qcmCorrect;
      const examAnswered = exams.reduce((s, e) => s + e.answeredCount, 0);
      const examCorrect = exams.reduce((s, e) => s + e.correctCount, 0);
      const examWrong = exams.reduce((s, e) => s + e.wrongCount, 0);
      const examTimeSec = exams.reduce((s, e) => s + e.sessionTimeSec, 0);

      return {
        partie,
        coursCount: cours.length,
        qcmAnswered: qcms.length,
        qcmCorrect,
        qcmWrong,
        qcmCorrectRate: calcRate(qcmCorrect, qcms.length),
        examSessions: exams.length,
        examAnswered,
        examCorrect,
        examWrong,
        examCorrectRate: calcRate(examCorrect, examAnswered),
        examTimeSec,
      };
    });
  }, [telemetry]);

  const chapterRows = useMemo<CiaChapterMetricRow[]>(() => {
    const map = new Map<string, CiaChapterMetricRow>();

    const ensureRow = (
      partie: string,
      section: string,
      chapitre: string,
      recordedAt: string
    ): CiaChapterMetricRow => {
      const key = `${partie}__${section}__${chapitre}`;
      const existing = map.get(key);
      if (existing) {
        if (recordedAt > existing.lastActivityAt) {
          existing.lastActivityAt = recordedAt;
        }
        return existing;
      }
      const created: CiaChapterMetricRow = {
        key,
        partie,
        section,
        chapitre,
        coursCount: 0,
        qcmAnswered: 0,
        qcmCorrect: 0,
        qcmWrong: 0,
        qcmCorrectRate: 0,
        examAnswered: 0,
        examCorrect: 0,
        examWrong: 0,
        examCorrectRate: 0,
        combinedAnswered: 0,
        combinedCorrect: 0,
        combinedWrong: 0,
        combinedCorrectRate: 0,
        combinedWrongRate: 0,
        lastActivityAt: recordedAt,
      };
      map.set(key, created);
      return created;
    };

    telemetry.coursLogs.forEach((c) => {
      const row = ensureRow(c.partie, c.section, c.chapitre, c.recordedAt);
      row.coursCount += 1;
    });

    telemetry.qcmLogs.forEach((q) => {
      const row = ensureRow(q.partie, q.section, q.chapitre, q.recordedAt);
      row.qcmAnswered += 1;
      if (q.isCorrect) row.qcmCorrect += 1;
      else row.qcmWrong += 1;
    });

    telemetry.examenBlancLogs.forEach((ex) => {
      ex.questionResults.forEach((qr) => {
        const row = ensureRow(qr.partie, qr.section, qr.chapitre, ex.recordedAt);
        row.examAnswered += 1;
        if (qr.isCorrect) row.examCorrect += 1;
        else row.examWrong += 1;
      });
    });

    const list = Array.from(map.values()).map((row) => {
      const combinedAnswered = row.qcmAnswered + row.examAnswered;
      const combinedCorrect = row.qcmCorrect + row.examCorrect;
      const combinedWrong = row.qcmWrong + row.examWrong;
      return {
        ...row,
        qcmCorrectRate: calcRate(row.qcmCorrect, row.qcmAnswered),
        examCorrectRate: calcRate(row.examCorrect, row.examAnswered),
        combinedAnswered,
        combinedCorrect,
        combinedWrong,
        combinedCorrectRate: calcRate(combinedCorrect, combinedAnswered),
        combinedWrongRate: calcRate(combinedWrong, combinedAnswered),
      };
    });

    return list.sort((a, b) => a.section.localeCompare(b.section) || a.chapitre.localeCompare(b.chapitre));
  }, [telemetry]);

  const exportTelemetryJson = useCallback(() => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings,
      aggregated,
      telemetry,
    };
    triggerDownload(
      `toolbox_cia_metrics_${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8'
    );
  }, [settings, aggregated, telemetry]);

  const exportTelemetryCsv = useCallback(() => {
    const header = [
      'Activite',
      'Partie',
      'Section',
      'Chapitre',
      'Titre',
      'QCM',
      'Nb_Bonne_Reponse',
      'Taux_Bonne_Reponse_Pct',
      'Nb_Mauvaise_Reponse',
      'Taux_Mauvaise_Reponse_Pct',
      'Temps_Session_Sec',
      'Date_ISO',
    ].join(';');

    const lines: string[] = [header];

    telemetry.coursLogs.forEach((c) => {
      lines.push(
        [
          'Cours',
          c.partie,
          c.section,
          c.chapitre,
          c.titre,
          '',
          '',
          '',
          '',
          '',
          '',
          c.recordedAt,
        ]
          .map(escapeCsvCell)
          .join(';')
      );
    });

    telemetry.qcmLogs.forEach((q) => {
      lines.push(
        [
          'QCM',
          q.partie,
          q.section,
          q.chapitre,
          q.titre,
          q.qcmCode,
          q.correctCount,
          q.correctRate,
          q.wrongCount,
          q.wrongRate,
          '',
          q.recordedAt,
        ]
          .map(escapeCsvCell)
          .join(';')
      );
    });

    telemetry.examenBlancLogs.forEach((e) => {
      lines.push(
        [
          'Examen Blanc',
          e.partie,
          e.section,
          e.chapitre,
          e.titre,
          `${e.answeredCount}/${e.totalQuestions}`,
          e.correctCount,
          e.correctRate,
          e.wrongCount,
          e.wrongRate,
          e.sessionTimeSec,
          e.recordedAt,
        ]
          .map(escapeCsvCell)
          .join(';')
      );
    });

    triggerDownload(
      `toolbox_cia_sessions_${new Date().toISOString().slice(0, 10)}.csv`,
      '\uFEFF' + lines.join('\n'),
      'text/csv;charset=utf-8'
    );
  }, [telemetry]);

  return (
    <CiaToolboxContext.Provider
      value={{
        settings,
        toggleSetting,
        setSetting,
        setAllSettings,
        telemetry,
        aggregated,
        partieRows,
        chapterRows,
        recordCoursView,
        recordQcmAttempt,
        recordExamenBlancSession,
        clearTelemetry,
        exportTelemetryJson,
        exportTelemetryCsv,
      }}
    >
      {children}
    </CiaToolboxContext.Provider>
  );
}

export function useCiaToolbox(): CiaToolboxContextValue {
  const ctx = useContext(CiaToolboxContext);
  if (!ctx) {
    throw new Error('useCiaToolbox must be used inside CiaToolboxProvider');
  }
  return ctx;
}
