import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  GitBranch,
  Layers,
  Search,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { useCiaToolbox } from '../../contexts/CiaToolboxContext';
import {
  CIA_SECTION_MIND_MAPS,
  CiaMindMapBranch,
  CiaMindMapLeaf,
} from '../../data/ciaMindMapsData';
import { CiaMockSectionCode } from '../../data/examenBlancCiaData';

interface CiaMindMapViewProps {
  onJumpToEntry?: (entryId: string, groupId?: string) => void;
  onLaunchSectionQuiz?: (section: CiaMockSectionCode) => void;
}

export function CiaMindMapView({
  onJumpToEntry,
  onLaunchSectionQuiz,
}: CiaMindMapViewProps) {
  const { readyScore } = useCiaToolbox();
  const [selectedSection, setSelectedSection] = useState<CiaMockSectionCode>('Section A');
  const [searchQuery, setSearchQuery] = useState('');
  const [collapsedBranches, setCollapsedBranches] = useState<Record<string, boolean>>({});
  const [selectedSelection, setSelectedSelection] = useState<{
    branch: CiaMindMapBranch;
    leaf?: CiaMindMapLeaf;
  } | null>(null);

  const activeMap = useMemo(
    () =>
      CIA_SECTION_MIND_MAPS.find((m) => m.section === selectedSection) ??
      CIA_SECTION_MIND_MAPS[0],
    [selectedSection]
  );

  const activeSectionStat = useMemo(
    () => readyScore.sections.find((s) => s.section === activeMap.section),
    [readyScore.sections, activeMap.section]
  );

  const filteredBranches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeMap.branches;
    return activeMap.branches
      .map((branch) => {
        const branchMatches =
          `${branch.code} ${branch.title} ${branch.summary}`.toLowerCase().includes(q);
        const matchingLeaves = branch.leaves.filter((leaf) =>
          `${leaf.label} ${leaf.detail} ${leaf.normRef ?? ''} ${leaf.examTrap ?? ''}`
            .toLowerCase()
            .includes(q)
        );
        if (branchMatches) return branch;
        if (matchingLeaves.length > 0) return { ...branch, leaves: matchingLeaves };
        return null;
      })
      .filter((b): b is CiaMindMapBranch => b !== null);
  }, [activeMap, searchQuery]);

  const effectiveSelection = useMemo(() => {
    if (selectedSelection) {
      const stillInSection = activeMap.branches.find(
        (b) => b.id === selectedSelection.branch.id
      );
      if (stillInSection) return selectedSelection;
    }
    const firstBranch = filteredBranches[0] ?? activeMap.branches[0];
    return firstBranch
      ? { branch: firstBranch, leaf: firstBranch.leaves[0] }
      : null;
  }, [selectedSelection, activeMap, filteredBranches]);

  const allCollapsed =
    filteredBranches.length > 0 &&
    filteredBranches.every((b) => Boolean(collapsedBranches[b.id]));

  const toggleAllBranches = () => {
    if (allCollapsed) {
      setCollapsedBranches({});
    } else {
      const next: Record<string, boolean> = {};
      filteredBranches.forEach((b) => {
        next[b.id] = true;
      });
      setCollapsedBranches(next);
    }
  };

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      {/* Header + Section Selector */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-4 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#8B0000]">
            <GitBranch className="h-3.5 w-3.5" />
            <span>Cartes mentales interactives · Programme officiel CIA Partie 1</span>
          </div>
          <h2 className="mt-1 text-lg font-bold tracking-tight text-slate-900">
            Mind Maps par Section (A · B · C · D)
          </h2>
          <p className="mt-0.5 text-xs text-slate-600">
            Explorez l’architecture des normes GIAS 2025, repérez les pièges d’examen et accédez aux fiches ou quiz ciblés en un clic.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1">
          {CIA_SECTION_MIND_MAPS.map((map) => {
            const stat = readyScore.sections.find((s) => s.section === map.section);
            const active = map.section === selectedSection;
            return (
              <button
                key={map.section}
                type="button"
                onClick={() => {
                  setSelectedSection(map.section);
                  setSelectedSelection(null);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-[#8B0000] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{map.section}</span>
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  ({map.weightPercent}%)
                  {stat && stat.answered > 0 ? ` · ${stat.accuracyPct}%` : ''}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Rechercher un concept ou une norme dans ${activeMap.section}...`}
            aria-label="Rechercher dans la carte mentale"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#8B0000] focus:bg-white focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Effacer la recherche"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-slate-400 hover:text-slate-700"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleAllBranches}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allCollapsed ? (
              <>
                <ChevronsUpDown className="h-3.5 w-3.5" />
                <span>Tout déplier</span>
              </>
            ) : (
              <>
                <ChevronsDownUp className="h-3.5 w-3.5" />
                <span>Tout replier</span>
              </>
            )}
          </button>

          {onLaunchSectionQuiz && (
            <button
              type="button"
              onClick={() => onLaunchSectionQuiz(activeMap.section)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#8B0000] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#700000] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Target className="h-3.5 w-3.5" />
              <span>Quiz ciblé {activeMap.section}</span>
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Mind Map Canvas + Inspector */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(290px,0.9fr)]">
        {/* Left: Visual Mind Map Tree */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          {/* Central Node */}
          <div className="rounded-xl border border-[#8B0000]/30 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
              <span className="font-mono font-bold text-[#8B0000]">
                {activeMap.section} · Pondération examen {activeMap.weightPercent} %
              </span>
              {activeSectionStat && activeSectionStat.answered > 0 && (
                <span
                  className={`font-mono font-bold ${
                    activeSectionStat.accuracyPct >= 75
                      ? 'text-emerald-700'
                      : 'text-[#8B0000]'
                  }`}
                >
                  Maîtrise mesurée : {activeSectionStat.accuracyPct} % ({activeSectionStat.correct}/{activeSectionStat.answered})
                </span>
              )}
            </div>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              {activeMap.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {activeMap.subtitle}
            </p>
          </div>

          {/* Connected Branches */}
          <div className="relative mt-4 space-y-3 pl-5 before:absolute before:top-0 before:bottom-4 before:left-2 before:w-px before:bg-slate-300">
            {filteredBranches.length === 0 ? (
              <div className="rounded-lg border border-slate-200 bg-white p-6 text-center text-xs text-slate-500">
                Aucun nœud ne correspond à « {searchQuery} » dans {activeMap.section}.
              </div>
            ) : (
              filteredBranches.map((branch) => {
                const isCollapsed = Boolean(collapsedBranches[branch.id]) && !searchQuery.trim();
                const isSelectedBranch = effectiveSelection?.branch.id === branch.id;

                return (
                  <div key={branch.id} className="relative">
                    {/* Connector elbow */}
                    <span
                      aria-hidden="true"
                      className="absolute top-5 -left-3 h-px w-3 bg-slate-300"
                    />

                    <div
                      className={`rounded-xl border bg-white transition-colors ${
                        isSelectedBranch ? 'border-[#8B0000]/50' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 px-4 py-3">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedSelection({ branch, leaf: branch.leaves[0] })
                          }
                          className="min-w-0 flex-1 text-left cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                            <span className="font-mono font-bold text-[#8B0000]">
                              {branch.code}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">
                              {branch.leaves.length} notions clés
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm font-bold text-slate-900">
                            {branch.title}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">{branch.summary}</p>
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setCollapsedBranches((prev) => ({
                              ...prev,
                              [branch.id]: !prev[branch.id],
                            }))
                          }
                          aria-label={isCollapsed ? 'Déplier la branche' : 'Replier la branche'}
                          className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
                        >
                          {isCollapsed ? (
                            <ChevronRight className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                      </div>

                      {!isCollapsed && (
                        <div className="relative space-y-2 border-t border-slate-100 bg-slate-50/40 px-4 py-3 pl-7 before:absolute before:top-3 before:bottom-5 before:left-4 before:w-px before:bg-slate-200">
                          {branch.leaves.map((leaf) => {
                            const isLeafActive = effectiveSelection?.leaf?.id === leaf.id;
                            return (
                              <div key={leaf.id} className="relative">
                                <span
                                  aria-hidden="true"
                                  className="absolute top-3.5 -left-3 h-px w-3 bg-slate-200"
                                />
                                <button
                                  type="button"
                                  onClick={() => setSelectedSelection({ branch, leaf })}
                                  className={`flex w-full items-start justify-between gap-3 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                                    isLeafActive
                                      ? 'border-[#8B0000] bg-rose-50/70 text-slate-900'
                                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-slate-900">
                                      {leaf.label}
                                    </p>
                                    {leaf.normRef && (
                                      <p className="mt-0.5 font-mono text-[10.5px] text-[#8B0000]">
                                        {leaf.normRef}
                                      </p>
                                    )}
                                  </div>
                                  {leaf.examTrap && (
                                    <span title="Piège d'examen signalé" className="mt-0.5 shrink-0">
                                      <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                                    </span>
                                  )}
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Concept Detail Inspector */}
        <aside className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5">
          {effectiveSelection ? (
            <div className="space-y-4">
              <div className="border-b border-slate-100 pb-3">
                <p className="font-mono text-xs font-bold text-[#8B0000]">
                  {activeMap.section} · {effectiveSelection.branch.code}
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900">
                  {effectiveSelection.leaf?.label ?? effectiveSelection.branch.title}
                </h3>
                {effectiveSelection.leaf?.normRef && (
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                    <Layers className="h-3.5 w-3.5 text-[#8B0000]" />
                    <span>Référence : {effectiveSelection.leaf.normRef}</span>
                  </p>
                )}
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-700">
                <div>
                  <p className="font-semibold text-slate-900">Synthèse opérationnelle</p>
                  <p className="mt-1">
                    {effectiveSelection.leaf?.detail ?? effectiveSelection.branch.summary}
                  </p>
                </div>

                {effectiveSelection.leaf?.examTrap && (
                  <div className="rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-amber-950">
                    <div className="flex items-center gap-1.5 font-bold text-amber-900">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
                      <span>Piège fréquent à l’examen CIA</span>
                    </div>
                    <p className="mt-1">{effectiveSelection.leaf.examTrap}</p>
                  </div>
                )}

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                    <Sparkles className="h-3.5 w-3.5 text-[#8B0000]" />
                    <span>Branche parente : {effectiveSelection.branch.title}</span>
                  </div>
                  <p className="mt-1 text-slate-600">{effectiveSelection.branch.summary}</p>
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500">
              Sélectionnez un nœud de la carte mentale pour consulter sa synthèse normative.
            </p>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            {effectiveSelection?.leaf?.entryId && onJumpToEntry && (
              <button
                type="button"
                onClick={() =>
                  onJumpToEntry(
                    effectiveSelection.leaf!.entryId!,
                    effectiveSelection.branch.groupId
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#8B0000] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#700000] whitespace-nowrap cursor-pointer"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Ouvrir la fiche {effectiveSelection.leaf.entryId}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}

            {onLaunchSectionQuiz && (
              <button
                type="button"
                onClick={() => onLaunchSectionQuiz(activeMap.section)}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:border-[#8B0000] hover:text-[#8B0000] whitespace-nowrap cursor-pointer"
              >
                <Target className="h-3.5 w-3.5 text-[#8B0000]" />
                <span>S’entraîner ({activeMap.section})</span>
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
