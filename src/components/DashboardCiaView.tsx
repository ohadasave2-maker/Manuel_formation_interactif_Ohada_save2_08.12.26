import { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Download,
  FileSpreadsheet,
  Layers,
  Power,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Timer,
  Trash2,
  X,
} from 'lucide-react';
import { useAppNavigation } from '../contexts/AppNavigationContext';
import {
  ToolboxCiaSwitchKey,
  useCiaToolbox,
} from '../contexts/CiaToolboxContext';
import {
  CIA_EXAM_PARTIE_SPECS,
  EXAMEN_BLANC_PARTIE_1_SECTIONS,
} from '../data/examenBlancCiaData';
import { PageNavigationTabs } from './PageNavigationTabs';

type DashboardTab = 'activite' | 'partie' | 'chapitre';
type ActivityFilter = 'all' | 'cours' | 'qcm' | 'examen-blanc';

function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}h ${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
  }
  return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}s`;
}

function formatDateTime(iso: string): string {
  try {
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

interface SwitchDescriptor {
  key: ToolboxCiaSwitchKey;
  title: string;
  fields: string;
}

const TOOLBOX_SWITCHES: SwitchDescriptor[] = [
  {
    key: 'recordCours',
    title: 'Enregistrement session Cours',
    fields: 'Partie, section, chapitre, titre',
  },
  {
    key: 'recordQcm',
    title: 'Enregistrement session QCM',
    fields:
      'Partie, section, chapitre, titre, QCM, nombre et taux bonne réponse et mauvaise réponse',
  },
  {
    key: 'recordExamenBlanc',
    title: 'Enregistrement session Examen Blanc',
    fields:
      'Partie, section, chapitre, titre, QCM, nombre et taux bonne & mauvaise réponse, temps de session',
  },
];

export function DashboardCiaView() {
  const nav = useAppNavigation();
  const {
    settings,
    toggleSetting,
    setAllSettings,
    telemetry,
    aggregated,
    partieRows,
    chapterRows,
    clearTelemetry,
    exportTelemetryCsv,
    exportTelemetryJson,
  } = useCiaToolbox();

  const [activeTab, setActiveTab] = useState<DashboardTab>('activite');
  const [activityFilter, setActivityFilter] = useState<ActivityFilter>('all');
  const [sectionFilter, setSectionFilter] = useState<string>('all');
  const [chapterSearch, setChapterSearch] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const hasAnyData =
    telemetry.coursLogs.length > 0 ||
    telemetry.qcmLogs.length > 0 ||
    telemetry.examenBlancLogs.length > 0;

  const allSwitchesEnabled =
    settings.recordCours && settings.recordQcm && settings.recordExamenBlanc;

  const availableSections = useMemo(() => {
    const set = new Set<string>();
    chapterRows.forEach((r) => set.add(r.section));
    return Array.from(set).sort();
  }, [chapterRows]);

  const filteredChapters = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return chapterRows.filter((row) => {
      if (sectionFilter !== 'all' && row.section !== sectionFilter) return false;
      if (!q) return true;
      return `${row.partie} ${row.section} ${row.chapitre}`.toLowerCase().includes(q);
    });
  }, [chapterRows, sectionFilter, chapterSearch]);

  // SVG Section accuracy bars for Section A..D from chapterRows
  const sectionChartRows = useMemo(() => {
    const map = new Map<
      string,
      {
        section: string;
        coursCount: number;
        answered: number;
        correct: number;
        wrong: number;
        totalTarget: number;
      }
    >();

    EXAMEN_BLANC_PARTIE_1_SECTIONS.forEach((sec) => {
      map.set(sec.section, {
        section: sec.section,
        coursCount: 0,
        answered: 0,
        correct: 0,
        wrong: 0,
        totalTarget: sec.questionCount,
      });
    });

    chapterRows.forEach((row) => {
      const existing = map.get(row.section) ?? {
        section: row.section,
        coursCount: 0,
        answered: 0,
        correct: 0,
        wrong: 0,
        totalTarget: 25,
      };
      existing.coursCount += row.coursCount;
      existing.answered += row.combinedAnswered;
      existing.correct += row.combinedCorrect;
      existing.wrong += row.combinedWrong;
      map.set(row.section, existing);
    });

    return Array.from(map.values()).map((item) => ({
      ...item,
      rate: item.answered > 0 ? Math.round((item.correct / item.answered) * 1000) / 10 : 0,
      wrongRate: item.answered > 0 ? Math.round((item.wrong / item.answered) * 1000) / 10 : 0,
    }));
  }, [chapterRows]);

  return (
    <div className="space-y-5">
      {/* Header + Navigation */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold text-[#8B0000]">
              E-CIA EXAM · Toolbox CIA &amp; Pilotage de la révision
            </p>
            <h1 className="mt-1.5 text-balance text-2xl font-bold tracking-tight text-slate-900">
              Dashboard CIA — Suivi par activité, partie et chapitre
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              Activez ou désactivez l’enregistrement de vos sessions de révision (Cours, QCM et
              Examen Blanc) et suivez vos taux de réussite, chapitres maîtrisés et temps de
              passage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {nav && (
              <>
                <button
                  type="button"
                  onClick={() => nav.goToExamenBlancCia(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#700000] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Timer className="h-3.5 w-3.5" />
                  <span>Examen Blanc (125 Q)</span>
                </button>
                <button
                  type="button"
                  onClick={() => nav.goToExamenCia('statique', false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#8B0000] hover:text-[#8B0000] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Award className="h-3.5 w-3.5 text-[#8B0000]" />
                  <span>Cours &amp; QCM CIA</span>
                </button>
              </>
            )}

            <PageNavigationTabs
              variant="default"
              compact
              alignMenu="right"
              tabs={[
                {
                  id: 'dashboard-cia',
                  label: 'Dashboard CIA',
                  icon: <BarChart3 className="h-3 w-3" />,
                  active: true,
                },
              ]}
            />
          </div>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-200 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Sessions Cours</span>
              <BookOpen className="h-4 w-4 text-[#8B0000]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {aggregated.uniqueCoursCount}
            </div>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {aggregated.coursViewsCount} consultations enregistrées
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Sessions QCM</span>
              <ClipboardCheck className="h-4 w-4 text-[#8B0000]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {aggregated.qcmCorrectRate} %
            </div>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              {aggregated.qcmCorrectCount} bonnes · {aggregated.qcmWrongCount} mauvaises ({aggregated.qcmWrongRate} %)
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Examens Blancs</span>
              <Timer className="h-4 w-4 text-[#8B0000]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {aggregated.examSessionsCount}
            </div>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              Réussite : {aggregated.examCorrectRate} % · {aggregated.examQuestionsAnswered} Q
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>Temps Examen Blanc</span>
              <Clock className="h-4 w-4 text-[#8B0000]" />
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900 tabular-nums">
              {formatDuration(aggregated.examTotalTimeSec)}
            </div>
            <p className="mt-1 text-xs text-slate-600 tabular-nums">
              Moy. / session : {formatDuration(aggregated.examAvgTimeSec)}
            </p>
          </div>
        </div>
      </section>

      {/* Toolbox CIA Parameters Section */}
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-rose-50 text-[#8B0000]">
              <SlidersHorizontal className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Paramètres Toolbox CIA — Enregistrement des sessions
              </h2>
              <p className="text-xs text-slate-500">
                Contrôlez individuellement la collecte des métriques de révision
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAllSettings(!allSwitchesEnabled)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer"
            >
              <Power className="h-3.5 w-3.5 text-[#8B0000]" />
              <span>{allSwitchesEnabled ? 'Tout désactiver' : 'Tout activer'}</span>
            </button>

            <button
              type="button"
              disabled={!hasAnyData}
              onClick={exportTelemetryCsv}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5 text-[#8B0000]" />
              <span>Export CSV</span>
            </button>

            <button
              type="button"
              disabled={!hasAnyData}
              onClick={exportTelemetryJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5 text-[#8B0000]" />
              <span>Export JSON</span>
            </button>

            {hasAnyData &&
              (confirmReset ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      clearTelemetry();
                      setConfirmReset(false);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#8B0000] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#700000] cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Confirmer RAZ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Annuler
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-rose-300 hover:text-[#8B0000] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Réinitialiser</span>
                </button>
              ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {TOOLBOX_SWITCHES.map((item) => {
            const enabled = settings[item.key];
            return (
              <div
                key={item.key}
                className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${
                  enabled
                    ? 'border-slate-200 bg-slate-50/70'
                    : 'border-slate-200 bg-white opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-xs font-bold text-slate-900 sm:text-sm">{item.title}</h3>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={item.title}
                      onClick={() => toggleSetting(item.key)}
                      className={`relative mt-0.5 inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                        enabled ? 'bg-[#8B0000]' : 'bg-slate-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                          enabled ? 'translate-x-4.5' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                    Métriques suivies : {item.fields}.
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className={enabled ? 'text-emerald-700' : 'text-slate-500'}>
                    {enabled ? 'Enregistrement actif' : 'Enregistrement désactivé'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Dashboard Views: Par Activité / Par Partie / Par Chapitre */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 px-6 py-4 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Vues du Dashboard CIA"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'activite'}
              onClick={() => setActiveTab('activite')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'activite'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par Activité
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'partie'}
              onClick={() => setActiveTab('partie')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'partie'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par Partie (1 · 2 · 3)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'chapitre'}
              onClick={() => setActiveTab('chapitre')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'chapitre'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Par Section &amp; Chapitre
            </button>
          </div>

          <span className="text-xs text-slate-500 tabular-nums">
            {telemetry.coursLogs.length +
              telemetry.qcmLogs.length +
              telemetry.examenBlancLogs.length}{' '}
            enregistrements stockés localement
          </span>
        </div>

        {/* Empty CTA banner if no data at all */}
        {!hasAnyData && (
          <div className="border-b border-slate-200 bg-slate-50/70 p-8 text-center">
            <Layers className="mx-auto h-7 w-7 text-[#8B0000]" />
            <h3 className="mt-2.5 text-sm font-bold text-slate-900">
              Aucune session de révision enregistrée pour le moment
            </h3>
            <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-slate-600">
              Ouvrez une fiche de cours dans E-CIA EXAM, répondez à un QCM ou validez un Examen
              Blanc pour alimenter automatiquement vos indicateurs par activité, partie et chapitre.
            </p>
            {nav && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => nav.goToExamenCia('statique', false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:border-[#8B0000] hover:text-[#8B0000] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#8B0000]" />
                  <span>Ouvrir Cours &amp; QCM CIA</span>
                </button>
                <button
                  type="button"
                  onClick={() => nav.goToExamenBlancCia(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
                >
                  <Timer className="h-3.5 w-3.5" />
                  <span>Lancer l’Examen Blanc (125 Q)</span>
                </button>
              </div>
            )}
          </div>
        )}

        {/* TAB 1: PAR ACTIVITÉ */}
        {activeTab === 'activite' && (
          <div className="space-y-6 p-6">
            {/* Activity Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
                {(
                  [
                    { id: 'all', label: 'Toutes les activités' },
                    { id: 'cours', label: `Cours (${telemetry.coursLogs.length})` },
                    { id: 'qcm', label: `QCM (${telemetry.qcmLogs.length})` },
                    {
                      id: 'examen-blanc',
                      label: `Examen Blanc (${telemetry.examenBlancLogs.length})`,
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActivityFilter(item.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activityFilter === item.id
                        ? 'bg-white text-[#8B0000] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity 1: Examen Blanc */}
            {(activityFilter === 'all' || activityFilter === 'examen-blanc') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Activité Examen Blanc (sessions chronométrées)
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {aggregated.examSessionsCount} session(s) · Taux moyen :{' '}
                    <strong className="text-slate-900">{aggregated.examCorrectRate} %</strong>
                  </span>
                </div>

                {telemetry.examenBlancLogs.length === 0 ? (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-500">
                    Aucune session d’examen blanc enregistrée.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">Partie</th>
                          <th className="px-3.5 py-2.5 font-semibold">Section</th>
                          <th className="px-3.5 py-2.5 font-semibold">Chapitre</th>
                          <th className="px-3.5 py-2.5 font-semibold">Titre</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">QCM</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Bonnes rép.</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Mauvaises rép.</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Temps session</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {telemetry.examenBlancLogs.map((ex) => (
                          <tr key={ex.id} className="hover:bg-slate-50/70">
                            <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                              {ex.partie}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-600">{ex.section}</td>
                            <td className="px-3.5 py-2.5 text-slate-700">{ex.chapitre}</td>
                            <td className="px-3.5 py-2.5 font-medium text-slate-900">
                              {ex.titre}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-slate-800">
                              {ex.answeredCount} / {ex.totalQuestions}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                              {ex.correctCount} ({ex.correctRate} %)
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-[#8B0000]">
                              {ex.wrongCount} ({ex.wrongRate} %)
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums font-semibold text-slate-900">
                              {formatDuration(ex.sessionTimeSec)}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono text-[11px] tabular-nums text-slate-500">
                              {formatDateTime(ex.recordedAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Activity 2: QCM */}
            {(activityFilter === 'all' || activityFilter === 'qcm') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Activité QCM (entraînements unitaires)
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {aggregated.qcmCorrectCount} bonnes ({aggregated.qcmCorrectRate} %) ·{' '}
                    {aggregated.qcmWrongCount} mauvaises ({aggregated.qcmWrongRate} %)
                  </span>
                </div>

                {telemetry.qcmLogs.length === 0 ? (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-500">
                    Aucun QCM enregistré pour le moment.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">Partie</th>
                          <th className="px-3.5 py-2.5 font-semibold">Section</th>
                          <th className="px-3.5 py-2.5 font-semibold">Chapitre</th>
                          <th className="px-3.5 py-2.5 font-semibold">Titre</th>
                          <th className="px-3.5 py-2.5 font-semibold">QCM</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Bonne rép.</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Mauvaise rép.</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {telemetry.qcmLogs.slice(0, 50).map((q) => (
                          <tr key={q.id} className="hover:bg-slate-50/70">
                            <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                              {q.partie}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-600">{q.section}</td>
                            <td className="px-3.5 py-2.5 text-slate-700">{q.chapitre}</td>
                            <td className="max-w-xs truncate px-3.5 py-2.5 font-medium text-slate-900">
                              {q.titre}
                            </td>
                            <td className="px-3.5 py-2.5 font-mono font-bold text-[#8B0000]">
                              {q.qcmCode}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                              {q.correctCount} ({q.correctRate} %)
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-[#8B0000]">
                              {q.wrongCount} ({q.wrongRate} %)
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono text-[11px] tabular-nums text-slate-500">
                              {formatDateTime(q.recordedAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Activity 3: Cours */}
            {(activityFilter === 'all' || activityFilter === 'cours') && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">
                    Activité Cours (fiches consultées)
                  </h3>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {aggregated.uniqueCoursCount} fiches uniques · {aggregated.coursViewsCount} vues
                  </span>
                </div>

                {telemetry.coursLogs.length === 0 ? (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-6 text-center text-xs text-slate-500">
                    Aucune consultation de cours enregistrée.
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-3.5 py-2.5 font-semibold">Partie</th>
                          <th className="px-3.5 py-2.5 font-semibold">Section</th>
                          <th className="px-3.5 py-2.5 font-semibold">Chapitre</th>
                          <th className="px-3.5 py-2.5 font-semibold">Titre</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Consultations</th>
                          <th className="px-3.5 py-2.5 font-semibold text-right">Dernière vue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 bg-white">
                        {telemetry.coursLogs.slice(0, 60).map((c) => (
                          <tr key={c.id} className="hover:bg-slate-50/70">
                            <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                              {c.partie}
                            </td>
                            <td className="px-3.5 py-2.5 text-slate-600">{c.section}</td>
                            <td className="px-3.5 py-2.5 text-slate-700">{c.chapitre}</td>
                            <td className="px-3.5 py-2.5 font-medium text-slate-900">
                              {c.titre}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-slate-800">
                              {c.viewCount}
                            </td>
                            <td className="px-3.5 py-2.5 text-right font-mono text-[11px] tabular-nums text-slate-500">
                              {formatDateTime(c.recordedAt)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PAR PARTIE */}
        {activeTab === 'partie' && (
          <div className="space-y-6 p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {CIA_EXAM_PARTIE_SPECS.map((spec) => {
                const metric = partieRows.find((r) => r.partie === spec.code);
                return (
                  <div
                    key={spec.id}
                    className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-[#8B0000]">
                        <span>{spec.code}</span>
                        <span className="font-mono tabular-nums">
                          {spec.nombreQuestions} Q · {spec.dureeLabel}
                        </span>
                      </div>
                      <h3 className="mt-1 text-base font-bold text-slate-900">
                        {spec.themePrincipal}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        Temps moyen officiel : {spec.tempsMoyenQuestionLabel} / question
                      </p>

                      <div className="mt-4 space-y-2 border-t border-slate-200 pt-3 text-xs tabular-nums">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Fiches cours vues</span>
                          <span className="font-mono font-bold text-slate-900">
                            {metric?.coursCount ?? 0}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">QCM répondus (taux)</span>
                          <span className="font-mono font-bold text-slate-900">
                            {metric?.qcmAnswered ?? 0} ({metric?.qcmCorrectRate ?? 0} %)
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Sessions Examen Blanc</span>
                          <span className="font-mono font-bold text-slate-900">
                            {metric?.examSessions ?? 0} ({metric?.examCorrectRate ?? 0} %)
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-600">Temps Examen Blanc</span>
                          <span className="font-mono font-bold text-slate-900">
                            {formatDuration(metric?.examTimeSec ?? 0)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {spec.available && nav ? (
                      <button
                        type="button"
                        onClick={() => nav.goToExamenBlancCia(false)}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#8B0000] px-3 py-2 text-xs font-semibold text-white hover:bg-[#700000] cursor-pointer"
                      >
                        <Timer className="h-3.5 w-3.5" />
                        <span>Lancer Examen Blanc {spec.code}</span>
                      </button>
                    ) : (
                      <div className="mt-4 rounded-lg border border-slate-200 bg-white px-3 py-2 text-center text-[11px] font-medium text-slate-500">
                        Programme officiel {spec.code} prêt pour intégration
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Partie</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Cours vus</th>
                    <th className="px-4 py-2.5 font-semibold text-right">QCM répondus</th>
                    <th className="px-4 py-2.5 font-semibold text-right">QCM Bonnes</th>
                    <th className="px-4 py-2.5 font-semibold text-right">QCM Mauvaises</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Examens blancs</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Exam. Bonnes (%)</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Temps cumulé</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {partieRows.map((row) => (
                    <tr key={row.partie} className="hover:bg-slate-50/70">
                      <td className="px-4 py-2.5 font-bold text-slate-900">{row.partie}</td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                        {row.coursCount}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                        {row.qcmAnswered}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                        {row.qcmCorrect} ({row.qcmCorrectRate} %)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-[#8B0000]">
                        {row.qcmWrong}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-700">
                        {row.examSessions} ({row.examAnswered} Q)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                        {row.examCorrect} ({row.examCorrectRate} %)
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono tabular-nums text-slate-900">
                        {formatDuration(row.examTimeSec)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PAR SECTION & CHAPITRE */}
        {activeTab === 'chapitre' && (
          <div className="space-y-6 p-6">
            {/* Clean Section Visual Bar Breakdown */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-slate-900">
                  Performance par Section du programme CIA (QCM + Examen Blanc)
                </h3>
                <span className="text-xs text-slate-500">
                  Répartition des 125 questions officielles de la Partie 1
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {sectionChartRows.map((sec) => (
                  <div
                    key={sec.section}
                    className="rounded-xl border border-slate-200 bg-white p-3.5"
                  >
                    <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                      <span>{sec.section}</span>
                      <span className="font-mono text-[#8B0000] tabular-nums">
                        {sec.rate} %
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-[#8B0000] transition-all"
                        style={{ width: `${Math.min(100, sec.rate)}%` }}
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
                      <span>{sec.coursCount} cours</span>
                      <span>
                        {sec.correct}/{sec.answered} Q réussies
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chapter Search & Filter */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={chapterSearch}
                  onChange={(e) => setChapterSearch(e.target.value)}
                  placeholder="Filtrer par chapitre, section ou partie..."
                  aria-label="Filtrer les chapitres CIA"
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#8B0000] focus:bg-white focus:outline-none"
                />
                {chapterSearch && (
                  <button
                    type="button"
                    onClick={() => setChapterSearch('')}
                    aria-label="Effacer"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <select
                aria-label="Filtrer par section"
                value={sectionFilter}
                onChange={(e) => setSectionFilter(e.target.value)}
                className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 focus:border-[#8B0000] focus:outline-none cursor-pointer"
              >
                <option value="all">Toutes les sections</option>
                {availableSections.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>

            {filteredChapters.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-slate-50/60 px-4 py-8 text-center text-xs text-slate-500">
                Aucun chapitre enregistré ne correspond à ce filtre.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
                    <tr>
                      <th className="px-3.5 py-2.5 font-semibold">Partie</th>
                      <th className="px-3.5 py-2.5 font-semibold">Section</th>
                      <th className="px-3.5 py-2.5 font-semibold">Chapitre</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">Cours</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">QCM</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">Examen Blanc</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">Bonnes rép.</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">Mauvaises rép.</th>
                      <th className="px-3.5 py-2.5 font-semibold text-right">Taux global</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {filteredChapters.map((row) => (
                      <tr key={row.key} className="hover:bg-slate-50/70">
                        <td className="px-3.5 py-2.5 font-semibold text-slate-900">
                          {row.partie}
                        </td>
                        <td className="px-3.5 py-2.5 text-slate-600">{row.section}</td>
                        <td className="px-3.5 py-2.5 font-medium text-slate-900">
                          {row.chapitre}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-slate-700">
                          {row.coursCount}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-slate-700">
                          {row.qcmAnswered > 0
                            ? `${row.qcmCorrect}/${row.qcmAnswered} (${row.qcmCorrectRate}%)`
                            : '—'}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-slate-700">
                          {row.examAnswered > 0
                            ? `${row.examCorrect}/${row.examAnswered} (${row.examCorrectRate}%)`
                            : '—'}
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-emerald-700">
                          {row.combinedCorrect} ({row.combinedCorrectRate} %)
                        </td>
                        <td className="px-3.5 py-2.5 text-right font-mono tabular-nums text-[#8B0000]">
                          {row.combinedWrong} ({row.combinedWrongRate} %)
                        </td>
                        <td className="px-3.5 py-2.5 text-right">
                          <span className="inline-flex items-center gap-1 font-mono font-bold text-slate-900 tabular-nums">
                            {row.combinedAnswered > 0 && row.combinedCorrectRate >= 75 && (
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
                            )}
                            <span>{row.combinedCorrectRate} %</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
