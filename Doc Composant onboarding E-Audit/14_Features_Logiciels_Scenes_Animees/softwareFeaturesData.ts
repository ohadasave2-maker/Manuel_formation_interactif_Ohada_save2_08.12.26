import type { SoftwareId } from './suiteData';

export type SoftwareFeatureVisualType =
  | 'kpi-grid'
  | 'motion-orbit'
  | 'donut-breakdown'
  | 'matrix-preview'
  | 'workflow-steps'
  | 'deliverable-preview';

export interface SoftwareKpiCardItem {
  label: string;
  value: string;
  sublabel: string;
  accent?: 'pink' | 'emerald' | 'sky' | 'amber';
}

export interface SoftwareDonutSegment {
  name: string;
  value: number;
  detail: string;
  color: string;
}

export interface SoftwareMatrixRow {
  label: string;
  cells: {
    text: string;
    tone: 'critical' | 'warn' | 'good' | 'info' | 'neutral';
  }[];
  total: string;
}

export interface SoftwareWorkflowStep {
  step: string;
  title: string;
  detail: string;
  command?: string;
}

export interface SoftwareHighlightGuide {
  dotColor: string;
  labelColorClass: string;
  title: string;
  description: string;
}

export type OrbitIconKind =
  | 'shield'
  | 'layers'
  | 'radar'
  | 'award'
  | 'compass'
  | 'spreadsheet'
  | 'git-branch'
  | 'database'
  | 'file-text'
  | 'bar-chart'
  | 'file-check'
  | 'building'
  | 'clipboard-list'
  | 'check-circle'
  | 'file-search'
  | 'grid'
  | 'alert-triangle'
  | 'list-checks'
  | 'network'
  | 'book-open'
  | 'gauge'
  | 'brain'
  | 'timer'
  | 'sliders'
  | 'scale'
  | 'pie-chart'
  | 'calculator'
  | 'folder-git'
  | 'user-check'
  | 'play-circle';

export type OrbitThemeTone = 'sky' | 'pink' | 'emerald' | 'amber' | 'violet' | 'crimson';

export interface SoftwareFeatureSlide {
  id: string;
  stepTitle: string;
  eyebrow: string;
  title: string;
  badgeCode: string;
  categoryLabel: string;
  summary: string;
  caracteristiques: string[];
  avantages: string[];
  guides: SoftwareHighlightGuide[];
  visualType: SoftwareFeatureVisualType;
  visualHeaderLabel: string;
  visualPayload: {
    kpis?: SoftwareKpiCardItem[];
    orbit?: {
      sectionKicker: string;
      headline: string;
      centerLabel: string;
      centerSub: string;
      ringItems: { code: string; label: string; detail: string }[];
      iconType: OrbitIconKind;
      satelliteIcons?: [OrbitIconKind, OrbitIconKind];
      accentTone?: OrbitThemeTone;
    };
    donut?: {
      title: string;
      subtitle: string;
      centerValue: string;
      centerCaption: string;
      rightSummary: string;
      segments: SoftwareDonutSegment[];
    };
    matrix?: {
      title: string;
      subtitle: string;
      columns: string[];
      rows: SoftwareMatrixRow[];
    };
    workflow?: {
      title: string;
      subtitle: string;
      commandExample: string;
      steps: SoftwareWorkflowStep[];
    };
    deliverable?: {
      title: string;
      subtitle: string;
      caption: string;
      formats: string[];
      commandUsed: string;
    };
  };
}

export interface SoftwareFeatureShowcase {
  softwareId: SoftwareId;
  monogram: string;
  accentHex: string;
  headline: string;
  subheadline: string;
  keyCharacteristicsSummary: string[];
  keyAdvantagesSummary: string[];
  slides: SoftwareFeatureSlide[];
}

export const SOFTWARE_FEATURES_MAP: Record<SoftwareId, SoftwareFeatureShowcase> = {
  'e-audit-pro': {
    softwareId: 'e-audit-pro',
    monogram: 'EP',
    accentHex: '#ec4899',
    headline: 'E-audit Pro · Fonctionnalités & Avantages',
    subheadline: 'Conduite intégrale des missions d’audit interne & contrôle interne (méthodologie IIA / CRIPP)',
    keyCharacteristicsSummary: [
      '1 000 contrôles classés par cycles, objectifs et risques',
      'Méthodologie IIA complète en 3 phases et 15 étapes guidées',
      'Automatisation intégrale des FRAP, rapports Word/PDF et suivi des recommandations',
      'Importation native de vos programmes de travail existants',
    ],
    keyAdvantagesSummary: [
      'Missions exécutées en 3 jours au lieu de 2 semaines (+40 % de missions/an)',
      'Traitement maîtrisé des missions complexes (fraude, risques, gouvernance)',
      'Montée en compétence accélérée des auditeurs juniors grâce aux guides intégrés',
    ],
    slides: [
      {
        id: 'eap-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · CARACTÉRISTIQUES & AVANTAGES',
        title: 'Conduire toute la mission d’audit de bout en bout',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'E-audit Pro centralise l’exécution méthodologique de l’audit interne : de la lettre de mission jusqu’à la clôture des recommandations, avec rédaction automatisée des livrables.',
        caracteristiques: [
          'Base structurée de 1 000 contrôles opérationnels répartis par cycles, objectifs d’audit et risques associés.',
          'Cycle méthodologique complet conforme aux normes IIA : 3 phases (Préparation, Réalisation, Conclusion) déclinées en 15 étapes.',
          'Missions thématiques et spécifiques incluses : évaluation du contrôle interne, détection de fraude, management des risques, gouvernance.',
          'Compatibilité totale avec vos programmes de travail existants par importation directe et export Word / PDF modifiable.',
        ],
        avantages: [
          'Réduction spectaculaire du cycle de mission : passage de 2 semaines à 3 jours en moyenne.',
          'Augmentation de +40 % du nombre de missions réalisables sur le plan annuel d’audit.',
          'Conformité native au CRIPP et réduction significative du temps d’encadrement des juniors.',
          'Visibilité en temps réel pour le chef de mission sur l’avancement par auditeur et par étape.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Gain opérationnel · Délai ramené à 3 jours',
            description:
              'La génération assistée des programmes de travail, des feuilles de test et des FRAP supprime les ressaisies et libère du temps pour l’analyse terrain.',
          },
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Menu Démarrer : E-audit pro',
            description:
              'Sélectionnez directement le logiciel puis la phase, l’étape et le mode souhaité sans mémoriser aucune commande complexe.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-AUDIT PRO',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-AUDIT PRO · ARCHITECTURE DES FEATURES',
            headline: 'Exécution complète de la mission en 3 phases & 15 étapes',
            centerLabel: '1 000',
            centerSub: 'Contrôles IIA',
            iconType: 'shield',
            satelliteIcons: ['layers', 'file-check'],
            accentTone: 'pink',
            ringItems: [
              {
                code: '01 · IIA 3/15',
                label: 'Parcours Méthodologique',
                detail: 'Préparation, Réalisation & Conclusion guidées.',
              },
              {
                code: '02 · FRAP',
                label: 'Livrables Automatisés',
                detail: 'Tests, feuilles de travail & rapports Word/PDF.',
              },
              {
                code: '03 · +40 %',
                label: 'Gain de Productivité',
                detail: 'Missions bouclées en 3 jours au lieu de 2 semaines.',
              },
            ],
          },
          kpis: [
            {
              label: 'Référentiel intégré',
              value: '1 000',
              sublabel: 'Contrôles classés par cycles & risques',
              accent: 'pink',
            },
            {
              label: 'Architecture IIA',
              value: '3 / 15',
              sublabel: '3 phases · 15 étapes normatives',
              accent: 'sky',
            },
            {
              label: 'Capacité annuelle',
              value: '+40 %',
              sublabel: 'Missions supplémentaires par an',
              accent: 'emerald',
            },
            {
              label: 'Durée de mission',
              value: '3 jours',
              sublabel: 'Au lieu de 2 semaines en moyenne',
              accent: 'amber',
            },
          ],
        },
      },
      {
        id: 'eap-methodology',
        stepTitle: 'Méthodologie IIA · 3 Phases & 15 Étapes',
        eyebrow: 'CARACTÉRISTIQUE N°1 · ARCHITECTURE NORMATIVE',
        title: 'Parcours guidé conforme au CRIPP & aux Normes 2025',
        badgeCode: '02',
        categoryLabel: 'Méthodologie IIA',
        summary:
          'Chaque mission suit la progression stricte Préparation → Réalisation → Conclusion avec contrôles de cohérence entre chaque étape.',
        caracteristiques: [
          'Phase Préparation : prise de connaissance, découpage en objets auditables, évaluation des risques et programme de travail.',
          'Phase Réalisation : réunion d’ouverture, exécution des tests d’audit, collecte des preuves et rédaction des FRAP.',
          'Phase Conclusion : projet de rapport, validation contradictoire, rapport définitif et plan de suivi des recommandations.',
          'Chaînage contextuel via [Etape précédente] pour réutiliser automatiquement les travaux antérieurs.',
        ],
        avantages: [
          'Élimine les oublis d’étapes obligatoires lors des revues qualité externes (EQA / Normes IIA).',
          'Permet aux auditeurs juniors de produire dès les premières semaines des dossiers au standard du cabinet.',
          'Assure une piste d’audit homogène d’un cycle et d’une filiale à l’autre.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Méthode des objectifs d’audit par les tâches clés',
            description:
              'Relie automatiquement chaque objectif d’audit à ses risques clés, aux contrôles attendus et aux tests de vérification terrain.',
          },
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Standardisation immédiate',
            description:
              'Chaque livrable porte les en-têtes normatifs, la référence de mission et la traçabilité complète.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'CYCLE MÉTHODOLOGIQUE · 3 PHASES & 15 ÉTAPES',
        visualPayload: {
          orbit: {
            sectionKicker: 'MÉTHODOLOGIE IIA · E-AUDIT PRO',
            headline: 'Cycle complet de conduite de mission en 3 phases',
            centerLabel: '15 Étapes',
            centerSub: 'Normes IIA · CRIPP',
            iconType: 'git-branch',
            satelliteIcons: ['list-checks', 'shield'],
            accentTone: 'sky',
            ringItems: [
              { code: 'P1', label: 'Préparation', detail: 'Prise de connaissance, risques & programme' },
              { code: 'P2', label: 'Réalisation', detail: 'Tests terrain, preuves & rédaction FRAP' },
              { code: 'P3', label: 'Conclusion', detail: 'Projet rapport, définitif & suivi reco.' },
            ],
          },
        },
      },
      {
        id: 'eap-controls-db',
        stepTitle: 'Base de 1 000 Contrôles & Importation',
        eyebrow: 'CARACTÉRISTIQUE N°2 · RÉFÉRENTIEL & PROGRAMMES',
        title: '1 000 contrôles prêts à l’emploi et import de vos modèles',
        badgeCode: '03',
        categoryLabel: 'Base de Contrôles',
        summary:
          'Accédez à une bibliothèque multi-cycles (Achats, Trésorerie, Ventes, Stocks, RH, SI, Fraude) tout en conservant vos propres programmes internes.',
        caracteristiques: [
          '1 000 contrôles pré-structurés par cycles opérationnels, processus, objectifs de contrôle interne et risques.',
          'Couverture étendue aux thématiques pointues : lutte contre la fraude, environnement de contrôle, gouvernance et ERM.',
          'Module d’importation permettant d’intégrer vos fichiers Excel ou programmes de travail internes existants.',
        ],
        avantages: [
          'Aucun démarrage à partir d’une page blanche : les contrôles pertinents sont prêts en quelques secondes.',
          'Capitalisation directe sur votre historique maison sans perdre vos spécificités sectorielles.',
          'Couverture plus exhaustive des zones d’anomalies souvent négligées faute de temps.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Mode Document vs Mode Database',
            description:
              'Utilisez le mode Document pour un programme ciblé (< 100 lignes) et le mode Database pour exploiter des manuels de procédures volumineux.',
          },
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Missions spécifiques fraude & risques',
            description:
              'Des scénarios dédiés permettent d’investiguer rapidement des signaux d’alerte ou des missions spéciales demandées par la Direction.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'VENTILATION DE LA BASE · 1 000 CONTRÔLES',
        visualPayload: {
          orbit: {
            sectionKicker: 'BASE DE CONTRÔLES · E-AUDIT PRO',
            headline: '1 000 contrôles multi-cycles & import de vos modèles',
            centerLabel: '1 000',
            centerSub: 'Contrôles classés',
            iconType: 'database',
            satelliteIcons: ['sliders', 'file-search'],
            accentTone: 'sky',
            ringItems: [
              { code: 'FIN', label: 'Cycles Financiers', detail: '320 contrôles trésorerie & compta' },
              { code: 'OPS', label: 'Achats & Stocks', detail: '280 contrôles flux opérationnels' },
              { code: 'FRD', label: 'Fraude & Gouv.', detail: '400 contrôles fraude, SI & ERM' },
            ],
          },
          donut: {
            title: 'Couverture de la base par domaine d’audit',
            subtitle: 'Répartition indicative des 1 000 contrôles intégrés',
            centerValue: '1 000',
            centerCaption: 'Contrôles',
            rightSummary: '900+ modes actifs disponibles',
            segments: [
              { name: 'Cycles financiers & trésorerie', value: 320, detail: '32 %', color: '#ec4899' },
              { name: 'Achats, stocks & ventes', value: 280, detail: '28 %', color: '#0ea5e9' },
              { name: 'Fraude & contrôle interne', value: 220, detail: '22 %', color: '#10b981' },
              { name: 'Gouvernance, RH & SI', value: 180, detail: '18 %', color: '#f59e0b' },
            ],
          },
        },
      },
      {
        id: 'eap-frap-automation',
        stepTitle: 'Automatisation FRAP & Rapports Word/PDF',
        eyebrow: 'CARACTÉRISTIQUE N°3 · RÉDACTION AUTOMATISÉE',
        title: 'Génération intégrale des FRAP et rapports structurés',
        badgeCode: '04',
        categoryLabel: 'Rédaction & Export',
        summary:
          'Transformez vos constats terrain en Feuilles de Révélation et d’Analyse de Problème (FRAP) complètes puis consolidez-les en rapport officiel.',
        caracteristiques: [
          'Algorithme structurant automatiquement chaque FRAP en 5 rubriques : Problème, Constat, Causes, Conséquences et Recommandations.',
          'Agrégation directe des FRAP validées dans la trame du projet de rapport et du rapport définitif.',
          'Export en un clic au format Word (.docx) entièrement modifiable et PDF figé daté pour diffusion et archivage.',
        ],
        avantages: [
          'Supprime les heures de mise en forme et d’harmonisation stylistique en fin de mission.',
          'Garantit des recommandations actionnables, rattachées à des causes racines clairement démontrées.',
          'Accélère la tenue de la réunion de clôture grâce à des supports immédiatement présentables.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Word pour éditer · PDF pour archiver',
            description:
              'Exportez en Word pour ajuster avec le chef de mission, puis figez en PDF lors de la diffusion au Comité d’Audit.',
          },
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Règle de preuve & traçabilité',
            description:
              'Chaque constat dans la FRAP renvoie directement aux tâches clés et échantillons vérifiés sur le terrain.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'CHAÎNE D’AUTOMATISATION · CONSTAT → RAPPORT',
        visualPayload: {
          orbit: {
            sectionKicker: 'RÉDACTION AUTOMATISÉE · E-AUDIT PRO',
            headline: 'De la saisie terrain à la FRAP et au rapport Word/PDF',
            centerLabel: '5 Blocs',
            centerSub: 'FRAP · Word · PDF',
            iconType: 'file-text',
            satelliteIcons: ['list-checks', 'file-check'],
            accentTone: 'emerald',
            ringItems: [
              { code: '01', label: 'Constats', detail: 'Faits terrain & causes racines IIA' },
              { code: '02', label: 'FRAP Auto', detail: 'Synthèse structurée en 5 rubriques' },
              { code: '03', label: 'Export 1-Clic', detail: 'Rapports Word éditables & PDF figés' },
            ],
          },
          workflow: {
            title: 'Pipeline automatisé FRAP & Rapport',
            subtitle: 'De la saisie du constat terrain au rapport définitif exportable',
            commandExample: '[Command] = FRAP  |  [Cycle] = Trésorerie  |  [Ref] = Caisse_01',
            steps: [
              { step: '01', title: 'Saisie des faits terrain', detail: 'Écart constaté, pièces examinées, références mission' },
              { step: '02', title: 'Structuration FRAP IIA', detail: 'Problème · Faits · Causes racines · Conséquences · Recommandation' },
              { step: '03', title: 'Consolidation Rapport', detail: 'Synthèse exécutive, note d’opinion et hiérarchisation des risques' },
              { step: '04', title: 'Export Word & PDF', detail: 'Document prêt pour validation contradictoire & Comité d’Audit' },
            ],
          },
        },
      },
      {
        id: 'eap-dashboard-reco',
        stepTitle: 'Tableau de bord & Suivi des Recommandations',
        eyebrow: 'CARACTÉRISTIQUE N°4 · PILOTAGE & SUIVI',
        title: 'Suivi temps réel des travaux, performances & recommandations',
        badgeCode: '05',
        categoryLabel: 'Pilotage & KPI',
        summary:
          'Pilotez l’avancement des auditeurs sur chaque étape et suivez automatiquement la mise en œuvre des recommandations issues de chaque mission.',
        caracteristiques: [
          'Tableau de bord consolidé mesurant les indicateurs de performance par mission et par auditeur.',
          'Tableau automatisé de suivi des recommandations : responsable, échéance, criticité et taux d’avancement.',
          'Vue d’état immédiate des travaux en cours, en retard ou en attente de revue manager.',
        ],
        avantages: [
          'Le Directeur d’Audit et les managers visualisent les points de blocage sans réunions de point chronophages.',
          'Réduit drastiquement les recommandations échues non soldées grâce au suivi structuré par mission.',
          'Fournit des indicateurs prêts à présenter en Comité d’Audit.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Suivi par criticité et échéance',
            description:
              'Les recommandations classées Critiques ou Élevées remontent automatiquement en priorité lors des relances.',
          },
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Mesure objective par auditeur',
            description:
              'Comparez les heures consommées, les étapes clôturées et la qualité documentaire par collaborateur.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'MATRICE PILOTAGE · SUIVI DES MISSIONS & RECOMMANDATIONS',
        visualPayload: {
          orbit: {
            sectionKicker: 'PILOTAGE & KPI · E-AUDIT PRO',
            headline: 'Avancement des missions & suivi des recommandations',
            centerLabel: 'Temps Réel',
            centerSub: 'KPI & Relances',
            iconType: 'bar-chart',
            satelliteIcons: ['alert-triangle', 'check-circle'],
            accentTone: 'amber',
            ringItems: [
              { code: 'KPI', label: 'Performance', detail: 'Heures & étapes par auditeur' },
              { code: 'CRIT', label: 'Priorisation', detail: 'Remontée des risques critiques' },
              { code: 'CLÔT', label: 'Clôture Reco', detail: 'Taux d’exécution & preuves' },
            ],
          },
          matrix: {
            title: 'Vue de suivi par criticité et statut d’avancement',
            subtitle: 'Exemple de pilotage des recommandations par niveau de risque',
            columns: ['Critique', 'En cours', 'Soldée'],
            rows: [
              {
                label: 'Risque Critique',
                cells: [
                  { text: '2 échues', tone: 'critical' },
                  { text: '3 suivies', tone: 'warn' },
                  { text: '9 clôturées', tone: 'good' },
                ],
                total: '14',
              },
              {
                label: 'Risque Élevé',
                cells: [
                  { text: '1 échue', tone: 'critical' },
                  { text: '5 suivies', tone: 'info' },
                  { text: '12 clôturées', tone: 'good' },
                ],
                total: '18',
              },
              {
                label: 'Risque Moyen',
                cells: [
                  { text: '0 échue', tone: 'neutral' },
                  { text: '4 suivies', tone: 'info' },
                  { text: '15 clôturées', tone: 'good' },
                ],
                total: '19',
              },
            ],
          },
        },
      },
      {
        id: 'eap-deliverable',
        stepTitle: 'Livrables réels & Atelier Pratique',
        eyebrow: 'CARACTÉRISTIQUE N°5 · MISE EN PRATIQUE IMMÉDIATE',
        title: 'Des tableaux normalisés directement exploitables en mission',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Visualisez un livrable réel produit par E-audit Pro et testez immédiatement les commandes du manuel dans l’Atelier Pratique.',
        caracteristiques: [
          'Tableaux standardisés (Programme de travail, FRAP, Feuilles de test) avec colonnes normalisées IIA.',
          'Commande unifiée via Menu Démarrer ou syntaxe structurée [Command] = Etape de mission.',
          'Compatible avec l’exécution dynamique (API n8n) et la revue interactive dans l’espace de travail.',
        ],
        avantages: [
          'Prise en main en moins de 30 secondes via le Menu Démarrer sans apprentissage technique préalable.',
          'Résultats homogènes et auditables dès la première commande exécutée.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Règle des 30 secondes',
            description:
              'Logiciel → Phase / Cycle → Étape → Test → Mode. Vous pouvez tester ce flux en direct dans l’Atelier Pratique.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU LIVRABLE RÉEL · E-AUDIT PRO',
        visualPayload: {
          orbit: {
            sectionKicker: 'ATELIER & LIVRABLE · E-AUDIT PRO',
            headline: 'Tableaux normalisés IIA exécutables en 30 secondes',
            centerLabel: '30 sec',
            centerSub: 'Menu Démarrer',
            iconType: 'file-check',
            satelliteIcons: ['play-circle', 'clipboard-list'],
            accentTone: 'pink',
            ringItems: [
              { code: 'CMD', label: 'Menu Démarrer', detail: 'Sélection guidée sans syntaxe' },
              { code: 'TAB', label: 'Livrable IIA', detail: 'Tableaux tâches clés & contrôles' },
              { code: 'LIVE', label: 'Atelier Live', detail: 'Exécution statique & dynamique API' },
            ],
          },
          deliverable: {
            title: 'Programme de travail & livrable généré',
            subtitle: 'Capture réelle extraite d’une mission E-audit Pro',
            caption:
              'Tableaux structurés avec rubrique, norme IIA, méthode des objectifs par tâches clés et contrôles associés.',
            formats: ['Tableau interactif', 'Export Word (.docx)', 'Export PDF archivé'],
            commandUsed: '[Command] = Etape de mission',
          },
        },
      },
    ],
  },

  'e-controle': {
    softwareId: 'e-controle',
    monogram: 'EC',
    accentHex: '#0ea5e9',
    headline: 'E-Surveillance Permanente · Fonctionnalités & Avantages',
    subheadline: 'Contrôles permanents Niveaux 1 & 2, inspection réseau & évaluation du contrôle interne',
    keyCharacteristicsSummary: [
      'Base étendue de 1 200 contrôles classés par cycles, objectifs et risques',
      'Séparation claire entre Niveau 1 (opérationnels) et Niveau 2 (contrôle permanent indépendant)',
      'Automatisation des rapports (Word/PDF) et suivi des recommandations par agence ou service',
      'Tableaux de bord de performance par mission et par contrôleur',
    ],
    keyAdvantagesSummary: [
      'Détection immédiate des agences ou services accumulant les mêmes anomalies récurrentes',
      'Alimentation directe et documentée du plan d’audit interne (Niveau 3)',
      'Exécution fluide des campagnes quotidiennes et mensuelles avec preuves archivées',
    ],
    slides: [
      {
        id: 'ec-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · SURVEILLANCE PERMANENTE N1 & N2',
        title: 'Piloter les contrôles opérationnels et indépendants sans angle mort',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'Conçu pour les équipes d’inspection, de conformité et de contrôle permanent afin de sécuriser les opérations quotidiennes et mensuelles sur tout le réseau.',
        caracteristiques: [
          'Bibliothèque spécialisée de 1 200 contrôles permanents structurés par cycles, objectifs et risques.',
          'Prise en charge native des contrôles de Niveau 1 (auto-contrôle hiérarchique quotidien) et de Niveau 2 (contrôle permanent mensuel/indépendant).',
          'Importation de vos checklists et programmes de surveillance déjà en vigueur dans l’entreprise ou la banque.',
          'Disponible en version standard prête à l’emploi ou personnalisée selon vos procédures internes.',
        ],
        avantages: [
          'Clarifie le rôle de chaque ligne de maîtrise et alimente objectivement le plan d’audit interne (Niveau 3).',
          'Identifie immédiatement sur le tableau de bord les agences ou services récurrents en anomalie.',
          'Réduit fortement le délai de consolidation des campagnes multi-sites et multi-agences.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Articulation des 3 lignes de maîtrise',
            description:
              'Les résultats récurrents de N1 et N2 signalent automatiquement les zones à couvrir en priorité par la 3e ligne (Audit interne).',
          },
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Preuves archivées & traçabilité',
            description:
              'Chaque campagne mensuelle ou quotidienne conserve ses justificatifs, constats et plans d’action associés.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-CONTRÔLE',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CONTRÔLE · ARCHITECTURE DES FEATURES',
            headline: 'Dispositif complet de contrôle permanent N1 & N2',
            centerLabel: '1 200',
            centerSub: 'Points de contrôle',
            iconType: 'layers',
            satelliteIcons: ['shield', 'building'],
            accentTone: 'sky',
            ringItems: [
              {
                code: '01 · N1 / N2',
                label: '3 Lignes de Maîtrise',
                detail: 'Contrôle opérationnel & revue permanente.',
              },
              {
                code: '02 · J / M / T',
                label: 'Campagnes Planifiées',
                detail: 'Contrôles quotidiens, mensuels & thématiques.',
              },
              {
                code: '03 · RECO',
                label: 'Suivi & Preuves',
                detail: 'Rapports Word/PDF et plans d’action tracés.',
              },
            ],
          },
          kpis: [
            {
              label: 'Base de points de contrôle',
              value: '1 200',
              sublabel: 'Contrôles N1 & N2 prêts à l’emploi',
              accent: 'sky',
            },
            {
              label: 'Lignes couvertes',
              value: 'N1 & N2',
              sublabel: 'Opérationnel + Contrôle permanent',
              accent: 'emerald',
            },
            {
              label: 'Campagnes supportées',
              value: 'J / M / T',
              sublabel: 'Quotidien, mensuel & thématique',
              accent: 'pink',
            },
            {
              label: 'Formats livrables',
              value: 'Word / PDF',
              sublabel: 'Rapports & suivi reco automatisés',
              accent: 'amber',
            },
          ],
        },
      },
      {
        id: 'ec-levels',
        stepTitle: 'Architecture Niveaux 1, 2 & Liaison Niveau 3',
        eyebrow: 'CARACTÉRISTIQUE N°1 · MODÈLE DES TROIS LIGNES',
        title: 'Distinction nette entre contrôle de niveau 1 et niveau 2',
        badgeCode: '02',
        categoryLabel: 'Gouvernance N1/N2',
        summary:
          'Séparez rigoureusement les vérifications intégrées aux opérations (Niveau 1) du contrôle permanent indépendant de second niveau (Niveau 2).',
        caracteristiques: [
          'Grilles dédiées Niveau 1 : contrôles de caisse fin de journée, double signature, validation de pièces avant saisie.',
          'Grilles dédiées Niveau 2 : revue indépendante sur échantillon, contrôle de conformité réglementaire, rapprochements sensibles.',
          'Passerelle analytique vers l’audit interne (Niveau 3) pour prioriser les missions d’inspection.',
        ],
        avantages: [
          'Évite la confusion des responsabilités entre opérationnels et contrôleurs permanents.',
          'Renforce l’indépendance exigée par les superviseurs bancaires, financiers et les Normes IIA.',
          'Permet au responsable du contrôle permanent de piloter un plan de contrôle mensuel fiable.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Niveau 1 · Contrôle opérationnel continu',
            description:
              'Vérifications quotidiennes réalisées au fil de l’eau par les chefs d’agence, superviseurs et managers directs.',
          },
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Niveau 2 · Contrôle permanent indépendant',
            description:
              'Tests périodiques réalisés par une équipe dédiée n’ayant aucun pouvoir d’engagement opérationnel.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'ARCHITECTURE · NIVEAUX 1 & 2 VERS AUDIT INTERNE',
        visualPayload: {
          orbit: {
            sectionKicker: 'DISPOSITIF DE MAÎTRISE · E-CONTRÔLE',
            headline: 'Complémentarité N1 / N2 et remontée vers le Niveau 3',
            centerLabel: '1 200',
            centerSub: 'Contrôles N1 & N2',
            iconType: 'network',
            satelliteIcons: ['user-check', 'shield'],
            accentTone: 'emerald',
            ringItems: [
              { code: 'N1', label: 'Niveau 1', detail: 'Contrôles quotidiens des managers opérationnels' },
              { code: 'N2', label: 'Niveau 2', detail: 'Vérifications indépendantes du contrôle permanent' },
              { code: 'N3', label: 'Lien Audit', detail: 'Remontée des failles vers le plan annuel (N3)' },
            ],
          },
        },
      },
      {
        id: 'ec-reccurrence',
        stepTitle: 'Détection des Agences & Services Récurrents',
        eyebrow: 'CARACTÉRISTIQUE N°2 · TABLEAU DE BORD MULTI-SITES',
        title: 'Repérer instantanément les entités à anomalies répétées',
        badgeCode: '03',
        categoryLabel: 'Scoring Réseau',
        summary:
          'Consolidez vos campagnes de contrôle permanent pour faire ressortir en un regard les agences ou services qui répètent les mêmes écarts.',
        caracteristiques: [
          'Tableau de bord de performance par mission, par contrôleur et par entité contrôlée.',
          'Historisation des taux d’anomalies d’une campagne mensuelle à la suivante.',
          'Classement automatique des processus les plus exposés dans le réseau.',
        ],
        avantages: [
          'Cible les inspections inopinées là où la dérive opérationnelle est prouvée.',
          'Mesure objectivement l’amélioration ou la dégradation d’une agence après plan d’action.',
        ],
        guides: [
          {
            dotColor: '#f43f5e',
            labelColorClass: 'text-rose-400',
            title: 'Alerte récurrence multi-périodes',
            description:
              'Un écart présent sur 2 campagnes consécutives signale un défaut de contrôle de Niveau 1 ou une défaillance managériale.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'MATRICE RÉSEAU · SUIVI DES ANOMALIES PAR ENTITÉ',
        visualPayload: {
          orbit: {
            sectionKicker: 'DÉTECTION RÉSEAU · E-CONTRÔLE',
            headline: 'Repérage instantané des agences à anomalies répétées',
            centerLabel: 'Multi-Sites',
            centerSub: 'Alerte Récurrence',
            iconType: 'building',
            satelliteIcons: ['alert-triangle', 'bar-chart'],
            accentTone: 'crimson',
            ringItems: [
              { code: 'SITES', label: 'Réseau Agences', detail: 'Comparatif mensuel multi-entités' },
              { code: 'ALERT', label: 'Récurrence', detail: 'Détection d’écarts sur 2+ cycles' },
              { code: 'N3', label: 'Escalade Audit', detail: 'Ciblage des inspections inopinées' },
            ],
          },
          matrix: {
            title: 'Suivi comparatif des campagnes N1 / N2 par site',
            subtitle: 'Détection des entités nécessitant une mission d’audit ciblée',
            columns: ['Taux écart', 'Récurrence', 'Décision'],
            rows: [
              {
                label: 'Agence Centre',
                cells: [
                  { text: '18 % écarts', tone: 'critical' },
                  { text: '3 mois suite', tone: 'critical' },
                  { text: 'Audit N3 urgent', tone: 'warn' },
                ],
                total: 'Critique',
              },
              {
                label: 'Direction Achats',
                cells: [
                  { text: '7 % écarts', tone: 'warn' },
                  { text: '1 mois', tone: 'info' },
                  { text: 'Suivi N2 renforcé', tone: 'info' },
                ],
                total: 'Vigilance',
              },
              {
                label: 'Agence Littoral',
                cells: [
                  { text: '1 % écart', tone: 'good' },
                  { text: 'Aucune', tone: 'good' },
                  { text: 'Conforme', tone: 'good' },
                ],
                total: 'Satisfaisant',
              },
            ],
          },
        },
      },
      {
        id: 'ec-thematic',
        stepTitle: 'Missions Thématiques & Questionnaires CI',
        eyebrow: 'CARACTÉRISTIQUE N°3 · ÉVALUATION DU CONTRÔLE INTERNE',
        title: 'Questionnaires de contrôle interne et missions thématiques ciblées',
        badgeCode: '04',
        categoryLabel: 'Missions Thématiques',
        summary:
          'Complétez la surveillance permanente par des évaluations complètes du contrôle interne sur des cycles sensibles ou réglementaires.',
        caracteristiques: [
          'Importation et adaptation facile de vos questionnaires de contrôle interne existants.',
          'Répartition équilibrée sur l’ensemble des cycles financiers, opérationnels, conformité et sécurité.',
          'Génération automatique du rapport de synthèse et de la matrice des faiblesses identifiées.',
        ],
        avantages: [
          'Standardise la qualité des livrables entre tous les contrôleurs permanents.',
          'Produit en un clic les rapports attendus par le Comité des Risques ou le régulateur.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Version standard ou personnalisée',
            description:
              'Intégrez vos propres seuils réglementaires, nomenclatures de comptes et procédures internes.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'VENTILATION · 1 200 POINTS DE CONTRÔLE',
        visualPayload: {
          orbit: {
            sectionKicker: 'QUESTIONNAIRES CI · E-CONTRÔLE',
            headline: '1 200 points de contrôle N1 & N2 sur tous vos cycles',
            centerLabel: '1 200',
            centerSub: 'Points CI · N1/N2',
            iconType: 'clipboard-list',
            satelliteIcons: ['pie-chart', 'sliders'],
            accentTone: 'pink',
            ringItems: [
              { code: '35%', label: 'Agences N1', detail: '420 points opérationnels quotidiens' },
              { code: '28%', label: 'Conformité N2', detail: '330 vérifications permanentes' },
              { code: '37%', label: 'Finances & SI', detail: '450 contrôles compta & habilitations' },
            ],
          },
          donut: {
            title: 'Répartition des contrôles permanents intégrés',
            subtitle: 'Couverture multi-cycles N1 & N2',
            centerValue: '1 200',
            centerCaption: 'Points CI',
            rightSummary: 'Import de vos grilles inclus',
            segments: [
              { name: 'Opérations & Agences (N1)', value: 420, detail: '35 %', color: '#0ea5e9' },
              { name: 'Conformité & Risques (N2)', value: 330, detail: '27.5 %', color: '#ec4899' },
              { name: 'Trésorerie & Comptabilité', value: 270, detail: '22.5 %', color: '#10b981' },
              { name: 'SI, Habilitations & Sécurité', value: 180, detail: '15 %', color: '#f59e0b' },
            ],
          },
        },
      },
      {
        id: 'ec-reco-automation',
        stepTitle: 'Suivi Automatisé des Actions Correctives',
        eyebrow: 'CARACTÉRISTIQUE N°4 · PLANS D’ACTION',
        title: 'Boucler chaque anomalie jusqu’à la preuve de correction',
        badgeCode: '05',
        categoryLabel: 'Suivi Recommandations',
        summary:
          'Ne laissez aucun écart N1/N2 sans porteur : chaque anomalie déclenche une action corrective suivie jusqu’à sa levée.',
        caracteristiques: [
          'Tableau automatisé généré pour chaque mission de contrôle permanent ou thématique.',
          'Affectation par service, responsable opérationnel, délai cible et statut de vérification.',
          'Export Word et PDF prêt à diffuser aux directions métiers concernées.',
        ],
        avantages: [
          'Responsabilise les managers de 1ère ligne sur la résolution effective de leurs écarts.',
          'Réduit la charge administrative de relance manuelle sur fichiers Excel dispersés.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Boucle fermée N1 → N2 → Clôture',
            description:
              'Le contrôleur permanent vérifie la pièce justificative de régularisation avant de clôturer l’action.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'WORKFLOW · CAMPAGNE DE SURVEILLANCE PERMANENTE',
        visualPayload: {
          orbit: {
            sectionKicker: 'PLANS D’ACTION · E-CONTRÔLE',
            headline: 'Boucle fermée de la constatation jusqu’à la preuve de levée',
            centerLabel: '100 %',
            centerSub: 'Actions Tracées',
            iconType: 'check-circle',
            satelliteIcons: ['list-checks', 'file-text'],
            accentTone: 'emerald',
            ringItems: [
              { code: '01', label: 'Porteur Désigné', detail: 'Affectation par service & échéance' },
              { code: '02', label: 'Justificatif', detail: 'Dépôt de la pièce corrective' },
              { code: '03', label: 'Validation N2', detail: 'Clôture contrôlée & rapport Word/PDF' },
            ],
          },
          workflow: {
            title: 'Exécution d’une campagne de contrôle N1 / N2',
            subtitle: 'Du ciblage des points de contrôle à la levée des anomalies',
            commandExample: 'Menu Démarrer : E-contrôle interne  →  [Command] = Etape de mission',
            steps: [
              { step: '01', title: 'Sélection des points (1 200)', detail: 'Choix des contrôles N1 quotidiens ou N2 mensuels' },
              { step: '02', title: 'Saisie & collecte preuves', detail: 'Constatations sur échantillon ou population complète' },
              { step: '03', title: 'Scoring & tableau récurrence', detail: 'Calcul des taux de conformité par agence / service' },
              { step: '04', title: 'Rapport Word/PDF & suivi', detail: 'Diffusion immédiate et suivi des plans d’action correctifs' },
            ],
          },
        },
      },
      {
        id: 'ec-deliverable',
        stepTitle: 'Aperçu Questionnaire & Livrable Réel',
        eyebrow: 'CARACTÉRISTIQUE N°5 · EXEMPLE CONCRET',
        title: 'Questionnaire structuré de contrôle interne prêt pour le terrain',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Consultez un extrait réel de questionnaire CI généré et lancez vos propres tests depuis l’Atelier Pratique.',
        caracteristiques: [
          'Colonnes normées : Objectif de contrôle, Risque couvert, Question clé, Preuve attendue, Conclusion.',
          'Lancement direct depuis le Menu Démarrer : E-contrôle interne.',
        ],
        avantages: [
          'Harmonisation immédiate des dossiers entre contrôleurs juniors et confirmés.',
          'Gain de temps considérable sur la préparation des campagnes périodiques.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Personnalisation immédiate',
            description:
              'Ajoutez vos propres seuils de validation et références de procédures internes en un clic.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU LIVRABLE RÉEL · QUESTIONNAIRE CI',
        visualPayload: {
          orbit: {
            sectionKicker: 'LIVRABLE TERRAIN · E-CONTRÔLE',
            headline: 'Grilles de contrôle permanent prêtes à déployer',
            centerLabel: 'N1 / N2',
            centerSub: 'Grille Terrain',
            iconType: 'file-search',
            satelliteIcons: ['play-circle', 'clipboard-list'],
            accentTone: 'sky',
            ringItems: [
              { code: 'STD', label: 'Standard / Perso', detail: 'Adaptable à vos seuils internes' },
              { code: 'PREUVE', label: 'Traçabilité', detail: 'Preuves, constats & conclusions' },
              { code: 'EXPORT', label: 'Word & PDF', detail: 'Livrable immédiat Comité Risques' },
            ],
          },
          deliverable: {
            title: 'Questionnaire d’évaluation du contrôle interne',
            subtitle: 'Capture réelle du livrable E-Surveillance Permanente',
            caption:
              'Grille de contrôle prête pour l’évaluation N1/N2 avec traçabilité des anomalies et recommandations.',
            formats: ['Grille interactive', 'Export Word', 'Export PDF'],
            commandUsed: '[Command] = Etape de mission',
          },
        },
      },
    ],
  },

  'e-cartographie': {
    softwareId: 'e-cartographie',
    monogram: 'CG',
    accentHex: '#f59e0b',
    headline: 'E-Cartographie · Fonctionnalités & Avantages',
    subheadline: 'Évaluation de maîtrise des risques, calcul de criticité & programme de travail en 1 minute',
    keyCharacteristicsSummary: [
      'Capacité d’identification jusqu’à 1 000 risques par cycle opérationnel et processus',
      'Calcul automatique de la criticité : Probabilité de survenance × Impact',
      'Production instantanée de la cartographie couleur avec plan d’action associé',
      'Génération automatique du programme de travail orienté contrôles clés',
    ],
    keyAdvantagesSummary: [
      'Cartographie complète et programme de travail produits en 1 minute au lieu de 2 semaines',
      'Respect strict de l’approche par les risques exigée par les Normes IIA (Norme 13.2)',
      'Tout risque critique sans contrôle clé devient systématiquement une ligne du programme de travail',
    ],
    slides: [
      {
        id: 'cg-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · CARTOGRAPHIE DES RISQUES EN 1 MINUTE',
        title: 'Transformer l’analyse de risques en programme d’audit actionnable',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'E-Cartographie automatise la chaîne complète : recensement des risques, cotation de maîtrise, matrice de criticité couleur et traduction immédiate en programme de travail.',
        caracteristiques: [
          'Capacité de modélisation jusqu’à 1 000 risques détaillés par cycles opérationnels et processus.',
          'Évaluation intégrée du dispositif de maîtrise des risques existant (contrôles clés présents ou absents).',
          'Moteur de calcul automatique : Criticité brute & résiduelle = Probabilité × Impact.',
          'Génération couplée de la cartographie couleur, du plan d’action et du programme de travail des contrôles.',
        ],
        avantages: [
          'Réduit 2 semaines d’ateliers et de consolidation tableur à 1 minute d’exécution guidée.',
          'Garantit la conformité à l’approche par les risques des Normes IIA (Norme 13.2).',
          'Assure qu’aucun risque critique non maîtrisé n’échappe au programme de tests de l’auditeur.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Passage de 2 semaines à 1 minute',
            description:
              'Recevez une demande de mission le lundi matin et disposez déjà d’une cartographie et d’un programme de travail structurés en quelques minutes.',
          },
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Zéro déconnexion entre Risques et Tests',
            description:
              'Un risque coté critique sans contrôle clé génère automatiquement la tâche d’audit correspondante.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-CARTOGRAPHIE',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CARTOGRAPHIE · ARCHITECTURE DES FEATURES',
            headline: 'Identification, cotation P × I & programmes de travail',
            centerLabel: '1 000',
            centerSub: 'Risques / cycle',
            iconType: 'radar',
            satelliteIcons: ['alert-triangle', 'list-checks'],
            accentTone: 'amber',
            ringItems: [
              {
                code: '01 · P × I',
                label: 'Moteur de Cotation',
                detail: 'Risque brut, contrôle clé & risque résiduel.',
              },
              {
                code: '02 · 1 MIN',
                label: 'Génération Instantanée',
                detail: 'Cartographie & tâches d’audit sans délai.',
              },
              {
                code: '03 · 13.2',
                label: 'Approche Risques IIA',
                detail: 'Lien direct entre risques critiques et tests.',
              },
            ],
          },
          kpis: [
            {
              label: 'Capacité par cycle',
              value: '1 000',
              sublabel: 'Risques identifiables par processus',
              accent: 'amber',
            },
            {
              label: 'Vitesse de génération',
              value: '1 min',
              sublabel: 'Au lieu de 2 semaines manuelles',
              accent: 'emerald',
            },
            {
              label: 'Formule moteur',
              value: 'P × I',
              sublabel: 'Probabilité × Impact + maîtrise',
              accent: 'pink',
            },
            {
              label: 'Référentiel',
              value: 'Norme 13.2',
              sublabel: 'Approche par les risques IIA',
              accent: 'sky',
            },
          ],
        },
      },
      {
        id: 'cg-scoring',
        stepTitle: 'Évaluation de Maîtrise & Calcul P × I',
        eyebrow: 'CARACTÉRISTIQUE N°1 · MOTEUR DE COTATION',
        title: 'Calcul automatique du risque brut, contrôle clé et risque résiduel',
        badgeCode: '02',
        categoryLabel: 'Cotation Risques',
        summary:
          'Évaluez objectivement la solidité des dispositifs de maîtrise afin de calculer la criticité réelle de chaque scénario de risque.',
        caracteristiques: [
          'Cotation structurée de la probabilité de survenance et de la gravité d’impact (financier, conformité, réputation).',
          'Prise en compte du niveau de conception et d’efficacité du dispositif de maîtrise en place.',
          'Classification immédiate en zones Critique, Élevée, Modérée ou Faible.',
        ],
        avantages: [
          'Supprime les cotations arbitraires grâce à une grille homogène entre tous les cycles.',
          'Met immédiatement en évidence les risques résiduels nécessitant un renforcement du contrôle interne.',
        ],
        guides: [
          {
            dotColor: '#f43f5e',
            labelColorClass: 'text-rose-400',
            title: 'Risque Critique sans contrôle clé',
            description:
              'Déclenche prioritairement une recommandation de conception ET un test approfondi au programme de travail.',
          },
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Risque Brut vs Risque Résiduel',
            description:
              'La maîtrise existante pondère l’exposition brute pour orienter les efforts d’audit sur le risque net.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'MATRICE DE CRITICITÉ · PROBABILITÉ × IMPACT',
        visualPayload: {
          orbit: {
            sectionKicker: 'MOTEUR DE COTATION · E-CARTOGRAPHIE',
            headline: 'Calcul automatique Risque Brut, Maîtrise & Risque Résiduel',
            centerLabel: 'P × I',
            centerSub: 'Cotation Objective',
            iconType: 'grid',
            satelliteIcons: ['scale', 'shield'],
            accentTone: 'crimson',
            ringItems: [
              { code: 'BRUT', label: 'Exposition', detail: 'Probabilité × gravité d’impact' },
              { code: 'CTRL', label: 'Maîtrise Clé', detail: 'Conception & efficacité en place' },
              { code: 'NET', label: 'Résiduel', detail: 'Classement Critique → Faible' },
            ],
          },
          matrix: {
            title: 'Cartographie couleur automatique par criticité',
            subtitle: 'Ventilation des risques d’un cycle selon leur score P × I',
            columns: ['Critique', 'Élevé', 'Maîtrisé'],
            rows: [
              {
                label: 'Achats & Fournisseurs',
                cells: [
                  { text: '4 critiques', tone: 'critical' },
                  { text: '6 élevés', tone: 'warn' },
                  { text: '14 couverts', tone: 'good' },
                ],
                total: '24',
              },
              {
                label: 'Trésorerie & Caisses',
                cells: [
                  { text: '5 critiques', tone: 'critical' },
                  { text: '4 élevés', tone: 'warn' },
                  { text: '11 couverts', tone: 'good' },
                ],
                total: '20',
              },
              {
                label: 'Stocks & Valorisation',
                cells: [
                  { text: '2 critiques', tone: 'critical' },
                  { text: '5 élevés', tone: 'info' },
                  { text: '13 couverts', tone: 'good' },
                ],
                total: '20',
              },
            ],
          },
        },
      },
      {
        id: 'cg-library',
        stepTitle: '1 000 Risques par Cycles & Processus',
        eyebrow: 'CARACTÉRISTIQUE N°2 · UNIVERS DES RISQUES',
        title: 'Couverture fine jusqu’à 1 000 risques opérationnels',
        badgeCode: '03',
        categoryLabel: 'Base Risques',
        summary:
          'Ne manquez aucun scénario d’erreur ou de fraude grâce à une taxonomie couvrant les principaux processus métier.',
        caracteristiques: [
          'Catalogue couvrant jusqu’à 1 000 risques répartis par cycles opérationnels et sous-processus.',
          'Description claire de chaque risque, de ses causes typiques et de son impact potentiel.',
          'Adaptable aux secteurs industriels, commerciaux, bancaires, assurances et services.',
        ],
        avantages: [
          'Accélère drastiquement les entretiens de prise de connaissance avec les opérationnels.',
          'Évite les angles morts lors de l’audit d’un nouveau processus peu connu de l’auditeur.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Granularité par sous-processus',
            description:
              'Chaque cycle (ex. Encaissements, Commandes, Paie, Crédits) dispose de ses risques spécifiques et contrôles attendus.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'RÉPARTITION · UNIVERS DES 1 000 RISQUES',
        visualPayload: {
          orbit: {
            sectionKicker: 'UNIVERS DES RISQUES · E-CARTOGRAPHIE',
            headline: 'Taxonomie complète jusqu’à 1 000 risques par cycle',
            centerLabel: '1 000',
            centerSub: 'Risques / Cycle',
            iconType: 'alert-triangle',
            satelliteIcons: ['database', 'pie-chart'],
            accentTone: 'pink',
            ringItems: [
              { code: '36%', label: 'Opérationnel', detail: 'Risques métier & scénarios fraude' },
              { code: '28%', label: 'Financier', detail: 'Fiabilité comptable & trésorerie' },
              { code: '36%', label: 'Conformité & SI', detail: 'Réglementation & gouvernance' },
            ],
          },
          donut: {
            title: 'Typologie des risques cartographiés',
            subtitle: 'Équilibre multi-processus de la bibliothèque',
            centerValue: '1 000',
            centerCaption: 'Risques max',
            rightSummary: 'Lien direct programme de travail',
            segments: [
              { name: 'Risques opérationnels & fraude', value: 360, detail: '36 %', color: '#f59e0b' },
              { name: 'Risques comptables & financiers', value: 280, detail: '28 %', color: '#ec4899' },
              { name: 'Risques de conformité & réglementaires', value: 210, detail: '21 %', color: '#0ea5e9' },
              { name: 'Risques SI & gouvernance', value: 150, detail: '15 %', color: '#10b981' },
            ],
          },
        },
      },
      {
        id: 'cg-workprogram',
        stepTitle: 'Génération Auto du Programme de Travail',
        eyebrow: 'CARACTÉRISTIQUE N°3 · LIEN DIRECT NORME 13.2',
        title: 'Du risque critique à la ligne de contrôle à tester sur le terrain',
        badgeCode: '04',
        categoryLabel: 'Programme d’Audit',
        summary:
          'Chaque cartographie générée produit automatiquement le plan d’action et le programme de travail structuré avec les contrôles à réaliser.',
        caracteristiques: [
          'Traduction automatique des risques priorisés en tâches clés et contrôles terrain.',
          'Production simultanée du plan d’action d’atténuation pour les directions opérationnelles.',
          'Commande dédiée : [Command] = /Cartographie des risques.',
        ],
        avantages: [
          'Justifie objectivement l’étendue des travaux auprès des audités et du Comité d’Audit.',
          'Économise des heures de mise en correspondance manuelle entre cartographie et tests.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Règle d’or de l’approche par les risques',
            description:
              'Un risque critique sans contrôle clé devient systématiquement une ligne prioritaire du programme de travail.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'WORKFLOW · CARTOGRAPHIE → PROGRAMME DE TRAVAIL',
        visualPayload: {
          orbit: {
            sectionKicker: 'PROGRAMME DE TRAVAIL · NORME 13.2',
            headline: 'Transformation directe des risques critiques en tests terrain',
            centerLabel: '1 min',
            centerSub: 'Risque → Test',
            iconType: 'list-checks',
            satelliteIcons: ['git-branch', 'file-check'],
            accentTone: 'emerald',
            ringItems: [
              { code: '01', label: 'Cycle Ciblé', detail: 'Périmètre & objectifs d’audit' },
              { code: '02', label: 'Matrice Couleur', detail: 'Hiérarchisation P × I + actions' },
              { code: '03', label: 'Tâches Clés', detail: 'Programme de travail généré' },
            ],
          },
          workflow: {
            title: 'Chaîne automatisée E-Cartographie',
            subtitle: 'Génération en 1 minute depuis le Menu Démarrer ou le chat',
            commandExample: '[Command] = /Cartographie des risques',
            steps: [
              { step: '01', title: 'Sélection du processus / cycle', detail: 'Choix du périmètre audité et de ses objectifs' },
              { step: '02', title: 'Recensement & cotation P × I', detail: 'Identification des risques et évaluation de la maîtrise' },
              { step: '03', title: 'Cartographie couleur & Plan d’action', detail: 'Tableau visuel hiérarchisé avec actions recommandées' },
              { step: '04', title: 'Programme de travail généré', detail: 'Liste exacte des contrôles à exécuter par les auditeurs' },
            ],
          },
        },
      },
      {
        id: 'cg-methodology-orbit',
        stepTitle: 'Alignement Norme 13.2 & Plan d’Audit',
        eyebrow: 'CARACTÉRISTIQUE N°4 · CONFORMITÉ CRIPP',
        title: 'Alimenter directement E-Audit Plan et les missions E-audit Pro',
        badgeCode: '05',
        categoryLabel: 'Interconnexion Suite',
        summary:
          'Vos cartographies alimentent directement le plan annuel d’audit (E-Audit Plan) et l’exécution des missions (E-audit Pro).',
        caracteristiques: [
          'Structure compatible avec l’importation Excel dans E-Audit Plan.',
          'Alignement natif avec la Norme 13.2 (Évaluation des risques de la mission) et la Norme 9.4 (Plan d’audit).',
        ],
        avantages: [
          'Continuité numérique parfaite entre cartographie macro, plan annuel et dossiers de travail.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Écosystème interconnecté',
            description:
              'Passez d’E-Cartographie à E-Audit Plan puis E-audit Pro sans aucune ressaisie manuelle.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'INTERCONNEXION · SUITE E-AUDIT',
        visualPayload: {
          orbit: {
            sectionKicker: 'APPROCHE PAR LES RISQUES · NORME 13.2',
            headline: 'De la cartographie au plan annuel puis à l’exécution terrain',
            centerLabel: '1 min',
            centerSub: 'Carto & Programme',
            iconType: 'network',
            satelliteIcons: ['radar', 'compass'],
            accentTone: 'sky',
            ringItems: [
              { code: '01', label: 'Cartographie', detail: 'Évaluation des risques & criticité P × I' },
              { code: '02', label: 'Plan Annuel', detail: 'Export direct vers E-Audit Plan' },
              { code: '03', label: 'Mission Terrain', detail: 'Programme prêt dans E-audit Pro' },
            ],
          },
        },
      },
      {
        id: 'cg-deliverable',
        stepTitle: 'Aperçu Cartographie Réelle & Atelier',
        eyebrow: 'CARACTÉRISTIQUE N°5 · EXEMPLE DE LIVRABLE',
        title: 'Cartographie couleur générée et prête pour présentation',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Observez un livrable réel de cartographie des risques produit par E-Cartographie et testez la commande dans l’Atelier.',
        caracteristiques: [
          'Tableau coloré hiérarchisé avec codes risques, criticité brute/nette, contrôles clés et actions.',
          'Commande directe : [Command] = /Cartographie des risques.',
        ],
        avantages: [
          'Support visuel immédiatement compréhensible par les opérationnels et le Comité d’Audit.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Prise en main guidée',
            description:
              'Testez la commande /Cartographie des risques dès maintenant depuis l’Atelier Pratique.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU LIVRABLE RÉEL · E-CARTOGRAPHIE',
        visualPayload: {
          orbit: {
            sectionKicker: 'CARTOGRAPHIE COULEUR · E-CARTOGRAPHIE',
            headline: 'Livrable visuel exécutif prêt pour le Comité d’Audit',
            centerLabel: 'Matrice',
            centerSub: 'Excel · Word · PDF',
            iconType: 'file-check',
            satelliteIcons: ['play-circle', 'grid'],
            accentTone: 'amber',
            ringItems: [
              { code: 'HEAT', label: 'Matrice Couleur', detail: 'Vue immédiate des zones critiques' },
              { code: 'PLAN', label: 'Plan d’Action', detail: 'Mesures d’atténuation associées' },
              { code: 'CMD', label: '/Cartographie', detail: 'Test direct dans l’Atelier Live' },
            ],
          },
          deliverable: {
            title: 'Cartographie des risques & plan d’action',
            subtitle: 'Capture réelle générée par E-Cartographie',
            caption:
              'Matrice des risques avec scores de probabilité, impact, dispositif de maîtrise et programme de contrôle dérivé.',
            formats: ['Matrice couleur', 'Export Excel / Word', 'PDF Comité'],
            commandUsed: '[Command] = /Cartographie des risques',
          },
        },
      },
    ],
  },

  'e-cia-exam': {
    softwareId: 'e-cia-exam',
    monogram: 'CI',
    accentHex: '#ec4899',
    headline: 'E-CIA Exam · Fonctionnalités & Avantages',
    subheadline: 'Préparation complète à l’examen CIA en français · Parties 1, 2 & 3 · 3 000 Q&R & Tuteur IA',
    keyCharacteristicsSummary: [
      'Cours synthétisés et structurés en français pour les Parties 1, 2 et 3 du programme officiel IIA',
      'Simulateur pratique de 1 000 questions-réponses commentées par partie (3 000 Q&R au total)',
      'Suite complète d’outils CIA intégrés : Mind Maps, ReadySCORE /750, Diagnostic 30 Q, Flashcards SM-2, Carnet d’erreurs & Examen Blanc 125 Q',
      'Tuteur IA contextuel « Explique-moi cette question » et lecture audio E-learning intégrée',
    ],
    keyAdvantagesSummary: [
      'Préparer et réussir l’examen CIA en français sans devoir déchiffrer des manuels anglophones massifs',
      'Maximiser la réussite dès la première tentative grâce au score prédictif et au ciblage des faiblesses',
      'Rythme de révision optimisé (mode examen réel 72 s/question + répétition espacée SM-2)',
    ],
    slides: [
      {
        id: 'ci-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · CERTIFICATION CIA EN FRANÇAIS',
        title: 'Tout l’écosystème pour réussir l’examen CIA au premier essai',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'E-CIA Exam combine des cours synthétisés en français sur les 3 parties, 1 000 Q&R par partie, des cartes mentales, un simulateur d’examen blanc et un coaching adaptatif.',
        caracteristiques: [
          'Couverture intégrale des Parties 1, 2 et 3 du programme officiel de l’IIA (Normes GIAS 2025 incluses).',
          'Banque de 1 000 questions-réponses commentées par partie avec explications détaillées des distracteurs.',
          'Outils avancés intégrés : Diagnostic 30 Q, Smart Quiz Builder, Indice ReadySCORE /750, Flashcards SM-2, Carnet d’erreurs et Mind Maps A–D.',
          'Mode Examen Blanc Pearson VUE complet (125 Q · 2 h 30, marquage Flag, rature Strikeout, écran de révision pré-soumission) et Tuteur IA.',
        ],
        avantages: [
          'Gain de temps massif : évite de lire des centaines de pages en anglais grâce à des fiches ciblées en français.',
          'Concentration directe sur vos lacunes via le Carnet d’erreurs et le générateur ciblé de QCM.',
          'Conditions psychologiques et chronométriques identiques au jour de l’examen officiel IIA.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Seuil cible · ReadySCORE ≥ 600 / 750',
            description:
              'L’indice prédictif suit votre progression par section pondérée (A 35 %, B 20 %, C 30 %, D 15 %) jusqu’au seuil officiel de réussite.',
          },
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Stratégie conseillée · Une partie à la fois',
            description:
              'Passez les 3 parties sur des mois séparés en validant systématiquement ≥ 75 % sur les séries chronométrées avant de planifier votre date.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-CIA EXAM',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · ARCHITECTURE DES FEATURES',
            headline: 'Préparation adaptative, Mind Maps & simulateur Pearson VUE',
            centerLabel: '3 000',
            centerSub: 'Q&R Parties 1–3',
            iconType: 'award',
            satelliteIcons: ['brain', 'book-open'],
            accentTone: 'pink',
            ringItems: [
              {
                code: '01 · A–D',
                label: 'Cours & Mind Maps',
                detail: 'Fiches GIAS 2025, audio HD & cartes mentales.',
              },
              {
                code: '02 · SM-2',
                label: 'Quiz & Flashcards',
                detail: 'Diagnostic 30 Q, Smart Quiz & répétition espacée.',
              },
              {
                code: '03 · 600+',
                label: 'ReadySCORE & Examen',
                detail: 'Simulation 125 Q · 2 h 30 en conditions réelles.',
              },
            ],
          },
          kpis: [
            {
              label: 'Banque d’entraînement',
              value: '3 000',
              sublabel: '1 000 Q&R par partie (P1, P2, P3)',
              accent: 'pink',
            },
            {
              label: 'Simulation officielle',
              value: '125 Q',
              sublabel: '2 h 30 (72 s/Q) façon Pearson VUE',
              accent: 'sky',
            },
            {
              label: 'Score de réussite',
              value: '600 / 750',
              sublabel: 'Indice prédictif ReadySCORE temps réel',
              accent: 'emerald',
            },
            {
              label: 'Sections Partie 1',
              value: 'A · B · C · D',
              sublabel: 'Cours, Mind Maps & Flashcards SM-2',
              accent: 'amber',
            },
          ],
        },
      },
      {
        id: 'ci-cours-mindmaps',
        stepTitle: 'Cours Synthétisés & Mind Maps Sections A–D',
        eyebrow: 'CARACTÉRISTIQUE N°1 · ASSIMILATION VISUELLE',
        title: 'Fiches structurées en français + Cartes mentales interactives',
        badgeCode: '02',
        categoryLabel: 'Cours & Mind Maps',
        summary:
          'Maîtrisez rapidement l’architecture des normes GIAS 2025 grâce à des fiches ciblées (Définition, Enjeux, Pièges examen) et des cartes mentales par section.',
        caracteristiques: [
          'Cours intégral structuré par chapitres (ex. Section A 35 %, Section B 20 %, Section C 30 %, Section D 15 %).',
          'Mind Maps interactives par section visualisant les concepts clés, les liens normatifs et les pièges récurrents.',
          'Audio HD E-learning intégré avec transcription synchronisée pour réviser même en déplacement.',
        ],
        avantages: [
          'Assimilation 2× plus rapide des nuances normatives souvent testées dans les énoncés pièges de l’IIA.',
          'Révision globale d’une section entière en quelques minutes avant une série de QCM.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Navigation fluide Cours ↔ Mind Map ↔ QCM',
            description:
              'Passez d’un nœud de carte mentale directement à la fiche de cours ou au quiz ciblé correspondant.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'ARCHITECTURE PROGRAMME · SECTIONS A À D',
        visualPayload: {
          orbit: {
            sectionKicker: 'PROGRAMME OFFICIEL IIA · E-CIA EXAM',
            headline: 'Pondération exacte des domaines et cours synthétisés',
            centerLabel: '100 %',
            centerSub: 'Programme Partie 1',
            iconType: 'book-open',
            satelliteIcons: ['network', 'play-circle'],
            accentTone: 'violet',
            ringItems: [
              { code: 'A·35%', label: 'Fondements', detail: 'Trois lignes, mandat, normes GIAS' },
              { code: 'B·20%', label: 'Indépendance', detail: 'Objectivité, sauvegardes & conflits' },
              { code: 'C·30%', label: 'Compétence', detail: 'Diligence, QAIP & amélioration' },
            ],
          },
        },
      },
      {
        id: 'ci-qcm-readyscore',
        stepTitle: 'Simulateur 1 000 Q&R, Diagnostic & ReadySCORE',
        eyebrow: 'CARACTÉRISTIQUE N°2 · ENTRAÎNEMENT ADAPTATIF',
        title: 'Diagnostic 30 Q, Smart Quiz Builder & Score prédictif sur 750',
        badgeCode: '03',
        categoryLabel: 'QCM & ReadySCORE',
        summary:
          'Mesurez votre niveau de départ en 30 questions, générez des QCM ciblés sur vos sections fragiles et suivez votre indice ReadySCORE vers les 600 points.',
        caracteristiques: [
          '1 000 Q&R par partie avec correction détaillée expliquant pourquoi chaque mauvaise option est erronée.',
          'Diagnostic initial rapide (30 questions) établissant votre profil instantané par section.',
          'Smart Quiz Builder générant des séries adaptées à vos faiblesses et un indice ReadySCORE prédictif sur 750 points.',
        ],
        avantages: [
          'Vous savez toujours exactement combien de points il vous manque et sur quelle section travailler.',
          'Évite de perdre du temps sur les chapitres déjà maîtrisés à > 85 %.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Tuteur IA « Explique-moi cette question »',
            description:
              'En cas d’incompréhension sur un piège normatif, demandez instantanément une explication pédagogique contextualisée.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'PONDÉRATION EXAMEN CIA · PARTIE 1',
        visualPayload: {
          orbit: {
            sectionKicker: 'QCM ADAPTATIF & IA · E-CIA EXAM',
            headline: 'Diagnostic 30 Q, Smart Quiz Builder & Indice ReadySCORE /750',
            centerLabel: '750 pts',
            centerSub: 'Cible ≥ 600 CIA',
            iconType: 'gauge',
            satelliteIcons: ['brain', 'pie-chart'],
            accentTone: 'emerald',
            ringItems: [
              { code: '30 Q', label: 'Diagnostic', detail: 'Cartographie instantanée A–D' },
              { code: 'SMART', label: 'Quiz Ciblé', detail: 'Focus automatique sur vos faiblesses' },
              { code: 'IA', label: 'Tuteur Newt', detail: 'Explication pédagogique instantanée' },
            ],
          },
          donut: {
            title: 'Pondération officielle utilisée dans ReadySCORE',
            subtitle: 'Calcul pondéré aligné sur le barème IIA (250 à 750 pts)',
            centerValue: '600+',
            centerCaption: 'Seuil CIA',
            rightSummary: 'Sections A, B, C & D couvertes',
            segments: [
              { name: 'Section A · Fondements de l’audit', value: 35, detail: '35 %', color: '#ec4899' },
              { name: 'Section C · Compétence & Diligence', value: 30, detail: '30 %', color: '#0ea5e9' },
              { name: 'Section B · Indépendance & Objectivité', value: 20, detail: '20 %', color: '#10b981' },
              { name: 'Section D · GRC & Fraude', value: 15, detail: '15 %', color: '#f59e0b' },
            ],
          },
        },
      },
      {
        id: 'ci-flashcards-vault',
        stepTitle: 'Flashcards SM-2, Carnet d’erreurs & Study Planner',
        eyebrow: 'CARACTÉRISTIQUE N°3 · MÉMORISATION LONG TERME',
        title: 'Répétition espacée, rejeu automatique des erreurs & planificateur',
        badgeCode: '04',
        categoryLabel: 'Rétention & Planning',
        summary:
          'Ancrage mémoriel scientifique grâce aux Flashcards SM-2, élimination automatique de vos points faibles via le Carnet d’erreurs (purge après 2/2 succès) et compte à rebours d’examen.',
        caracteristiques: [
          'Paquets de Flashcards à répétition espacée (algorithme SM-2) classés par section.',
          'Carnet d’erreurs automatique enregistrant chaque QCM raté avec rejeu ciblé et purge après 2 réussites consécutives.',
          'Study Planner dynamique calculant vos objectifs quotidiens selon votre date d’examen (J-XX).',
        ],
        avantages: [
          'Ne plus jamais retomber deux fois dans le même piège le jour J.',
          'Maintien d’une cadence réaliste jusqu’à la date d’examen sans surcharge mentale.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Règle de purge 2/2 du Carnet d’erreurs',
            description:
              'Une question ratée n’est retirée de votre coffre qu’après deux validations réussies successives lors des sessions de rejeu.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'BOUCLE DE PROGRESSION · PRÉPARATION CIA',
        visualPayload: {
          orbit: {
            sectionKicker: 'RÉTENTION SM-2 & VAULT · E-CIA EXAM',
            headline: 'Flashcards espacées, Carnet d’erreurs 2/2 & Study Planner',
            centerLabel: 'SM-2',
            centerSub: 'Purge 2/2 Erreurs',
            iconType: 'brain',
            satelliteIcons: ['layers', 'check-circle'],
            accentTone: 'amber',
            ringItems: [
              { code: 'ANKI', label: 'Flashcards SM-2', detail: 'Répétition espacée par chapitre' },
              { code: 'VAULT', label: 'Carnet Erreurs', detail: 'Rejeu auto jusqu’à 2/2 succès' },
              { code: 'J-XX', label: 'Study Planner', detail: 'Objectifs quotidiens dynamiques' },
            ],
          },
          workflow: {
            title: 'Parcours optimisé jusqu’à la réussite',
            subtitle: 'Enchaînement recommandé dans l’espace Features CIA',
            commandExample: 'Menu Outils → Features CIA → ReadySCORE / Vault / Examen Blanc',
            steps: [
              { step: '01', title: 'Diagnostic initial (30 Q)', detail: 'Mesurer votre niveau de départ sur A, B, C et D' },
              { step: '02', title: 'Cours + Mind Maps + SM-2', detail: 'Consolider les notions faibles et mémoriser les règles' },
              { step: '03', title: 'Carnet d’erreurs (rejeu 2/2)', detail: 'Purger systématiquement chaque question manquée' },
              { step: '04', title: 'Examen Blanc 125 Q · 2 h 30', detail: 'Valider ≥ 600 / 750 en conditions Pearson VUE' },
            ],
          },
        },
      },
      {
        id: 'ci-pearson-vue',
        stepTitle: 'Examen Blanc 125 Q & Révision Pré-soumission',
        eyebrow: 'CARACTÉRISTIQUE N°4 · SIMULATION RÉELLE',
        title: 'Interface fidèle au centre d’examen officiel Pearson VUE',
        badgeCode: '05',
        categoryLabel: 'Examen Blanc',
        summary:
          'Entraînez-vous sur 125 questions en 2 h 30 avec marquage de questions, rature des options éliminées et grille finale de révision avant validation.',
        caracteristiques: [
          'Chronomètre officiel de 2 h 30 (cadence cible 72 s/question) avec alertes de gestion du temps.',
          'Fonctions Flag (marquer pour révision) et Strikeout (barrer les réponses éliminées).',
          'Écran de révision finale pré-soumission filtrant les questions non répondues ou marquées.',
        ],
        avantages: [
          'Supprime le stress de l’interface inconnue et maîtrise la gestion du chronomètre le jour de l’examen.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Cadence optimale ≤ 72 s / question',
            description:
              'Le tableau de bord CIA mesure votre rythme exact question par question pour vous éviter de manquer de temps sur le dernier quart.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'GRILLE DE CONTRÔLE · PRÉ-SOUMISSION EXAMEN BLANC',
        visualPayload: {
          orbit: {
            sectionKicker: 'SIMULATEUR OFFICIEL · PEARSON VUE',
            headline: 'Examen Blanc 125 Q en 2 h 30 avec Flag, Strikeout & Révision',
            centerLabel: '125 Q',
            centerSub: '2 h 30 · 72 s/Q',
            iconType: 'timer',
            satelliteIcons: ['list-checks', 'gauge'],
            accentTone: 'sky',
            ringItems: [
              { code: 'FLAG', label: 'Marquage Flag', detail: 'Repérer les questions à revoir' },
              { code: 'STRK', label: 'Strikeout', detail: 'Barrer les distracteurs éliminés' },
              { code: 'PRE', label: 'Pré-Soumission', detail: 'Écran de révision finale avant validation' },
            ],
          },
          matrix: {
            title: 'Statut de préparation par outil de révision',
            subtitle: 'Critères de validation avant passage au centre Pearson VUE',
            columns: ['Cible CIA', 'Outil clé', 'Validation'],
            rows: [
              {
                label: 'ReadySCORE',
                cells: [
                  { text: '≥ 600 / 750', tone: 'good' },
                  { text: 'Dashboard CIA', tone: 'info' },
                  { text: 'Prêt', tone: 'good' },
                ],
                total: 'Requis',
              },
              {
                label: 'Cadence Examen',
                cells: [
                  { text: '≤ 72 s / Q', tone: 'good' },
                  { text: 'Examen Blanc 125 Q', tone: 'info' },
                  { text: 'Maîtrisée', tone: 'good' },
                ],
                total: 'Requis',
              },
              {
                label: 'Carnet d’erreurs',
                cells: [
                  { text: '0 en attente', tone: 'warn' },
                  { text: 'Rejeu 2/2', tone: 'info' },
                  { text: 'À purger', tone: 'warn' },
                ],
                total: 'Continu',
              },
            ],
          },
        },
      },
      {
        id: 'ci-deliverable',
        stepTitle: 'Aperçu Module & Vidéo de Présentation',
        eyebrow: 'CARACTÉRISTIQUE N°5 · PRISE EN MAIN',
        title: 'Interface complète cours, quiz et suivi de progression',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Découvrez un aperçu de la fiche de révision structurée et accédez à l’Atelier ou aux Features CIA en un clic.',
        caracteristiques: [
          'Fiches synthétiques, vidéos intégrées, mode statique et mode dynamique dans un même espace.',
          'Accès direct depuis Menu Démarrer : E-CIA exam part 1 / 2 / 3.',
        ],
        avantages: [
          'Tout le nécessaire pour préparer la certification CIA sans disperser vos notes sur plusieurs supports.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Disponible dans Outils → Features CIA',
            description:
              'Retrouvez à tout moment le Diagnostic, les Mind Maps, les Flashcards SM-2 et le Carnet d’erreurs dans le menu Outils.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU MODULE RÉEL · E-CIA EXAM',
        visualPayload: {
          orbit: {
            sectionKicker: 'ESPACE FORMATION FR · E-CIA EXAM',
            headline: 'Cours français, audio HD & Toolbox CIA intégrée',
            centerLabel: '3 000',
            centerSub: 'Q&R Commentées',
            iconType: 'play-circle',
            satelliteIcons: ['book-open', 'award'],
            accentTone: 'pink',
            ringItems: [
              { code: 'P1–P3', label: '3 Parties IIA', detail: 'Programme complet GIAS 2025 en FR' },
              { code: 'AUDIO', label: 'E-Learning HD', detail: 'Écoute & transcription synchronisée' },
              { code: 'TOOLS', label: 'Features CIA', detail: 'Accès direct via le menu Outils' },
            ],
          },
          deliverable: {
            title: 'Support de cours & entraînement E-CIA Exam',
            subtitle: 'Capture réelle du module de formation CIA en français',
            caption:
              'Structure synthétique en français orientée réussite rapide aux Parties 1, 2 et 3 du CIA.',
            formats: ['Fiches FR', '1 000 Q&R/partie', 'Mind Maps & SM-2'],
            commandUsed: '[Command] = Module formation CIA',
          },
        },
      },
    ],
  },

  'e-audit-manager': {
    softwareId: 'e-audit-manager',
    monogram: 'EM',
    accentHex: '#10b981',
    headline: 'E-Audit Plan (Manager) · Fonctionnalités & Avantages',
    subheadline: 'Élaboration du Plan Annuel d’Audit par les risques en 1 minute · Normes 2010 & 9.4 CRIPP',
    keyCharacteristicsSummary: [
      'Importation directe de vos cartographies des risques Excel existantes',
      'Cotation, priorisation et hiérarchisation automatiques des univers auditables',
      'Formulation du Plan Annuel d’Audit et du plan par risques critiques en 1 minute',
      'Conformité native Norme 2010 / MPA 2010-1 et Norme 9.4 du CRIPP',
    ],
    keyAdvantagesSummary: [
      'Élaboration du plan annuel en 1 minute au lieu de 1 à 2 mois de réflexion et arbitrage',
      'Plan solide, objectivé et défendable mission par mission devant le Comité d’Audit',
      'Identification transparente des risques critiques non couverts assumés faute de capacité',
    ],
    slides: [
      {
        id: 'em-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · PLAN ANNUEL PAR LES RISQUES',
        title: 'Construire et justifier votre Plan Annuel d’Audit en 1 minute',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'Conçu pour les Directeurs de l’Audit Interne (DAI) et responsables de planification : transformez vos cartographies Excel en un plan annuel arbitré, chiffré et conforme au CRIPP.',
        caracteristiques: [
          'Importation directe de vos cartographies des risques au format Excel quelle que soit leur taille.',
          'Algorithme automatique de cotation, pondération, priorisation et hiérarchisation des risques.',
          'Formulation du Plan Annuel d’Audit complet, du plan d’audit par risques critiques et du référentiel des missions.',
          'Génération des programmes de travail de base directement dérivés des missions retenues au plan.',
        ],
        avantages: [
          'Réduit 1 à 2 mois de travail d’arbitrage annuel à 1 minute d’exécution automatisée.',
          'Fournit au DAI un plan chiffré et incontestable face au Comité d’Audit (avec liste explicite des risques critiques non couverts).',
          'Cible les ressources d’audit là où la probabilité d’anomalie est maximale plutôt que par rotation systématique.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Exigence Norme 9.4 & 2010 du CRIPP',
            description:
              'Le plan doit être fondé sur une évaluation documentée des risques, au moins annuelle, en tenant compte de la capacité et des ressources disponibles.',
          },
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Défense face au Comité d’Audit',
            description:
              'Démontrez pourquoi chaque mission est priorisée et quels risques critiques restent hors capacité budgétaire.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-AUDIT PLAN',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-AUDIT PLAN · ARCHITECTURE DES FEATURES',
            headline: 'Priorisation par les risques & arbitrage Comité d’Audit',
            centerLabel: '1 min',
            centerSub: 'Plan annuel IIA',
            iconType: 'compass',
            satelliteIcons: ['scale', 'bar-chart'],
            accentTone: 'emerald',
            ringItems: [
              {
                code: '01 · SCORING',
                label: 'Import Cartographie',
                detail: 'Hiérarchisation pondérée de l’univers d’audit.',
              },
              {
                code: '02 · CAPACITÉ',
                label: 'Allocation Jours/H',
                detail: 'Couverture budgétaire & missions critiques.',
              },
              {
                code: '03 · COMITÉ',
                label: 'Justification 2010',
                detail: 'Arbitrage risques couverts vs non couverts.',
              },
            ],
          },
          kpis: [
            {
              label: 'Durée d’élaboration',
              value: '1 min',
              sublabel: 'Au lieu de 1 à 2 mois manuels',
              accent: 'emerald',
            },
            {
              label: 'Source d’entrée',
              value: 'Excel / Carto',
              sublabel: 'Importation directe de vos matrices',
              accent: 'sky',
            },
            {
              label: 'Conformité CRIPP',
              value: '2010 & 9.4',
              sublabel: 'MPA 2010-1 & Plan par les risques',
              accent: 'pink',
            },
            {
              label: 'Arbitrage Comité',
              value: '100 % tracé',
              sublabel: 'Risques couverts vs non couverts',
              accent: 'amber',
            },
          ],
        },
      },
      {
        id: 'em-import-rank',
        stepTitle: 'Import Cartographies & Hiérarchisation',
        eyebrow: 'CARACTÉRISTIQUE N°1 · SCORING DE PRIORISATION',
        title: 'Cotation et classement automatique de votre univers d’audit',
        badgeCode: '02',
        categoryLabel: 'Import & Ranking',
        summary:
          'Importez votre cartographie des risques Excel et laissez E-Audit Plan scorer, pondérer et hiérarchiser chaque entité ou processus auditable.',
        caracteristiques: [
          'Lecture automatisée des fichiers de cartographie Excel multi-entités et multi-processus.',
          'Pondération combinant criticité intrinsèque, dernière date d’audit, incidents récents et changements majeurs.',
          'Classement ordonné du score maximal au score minimal avec justification de rang.',
        ],
        avantages: [
          'Élimine les biais subjectifs dans le choix des missions annuelles.',
          'Valorise immédiatement les cartographies déjà réalisées dans l’organisation.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Pondération multi-critères transparente',
            description:
              'Chaque mission retenue affiche sa note de risque, le budget-jours estimé et sa priorité (P1 Critique, P2 Élevée, P3 Normale).',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'CLASSEMENT AUTOMATIQUE · UNIVERS D’AUDIT PRIORISÉ',
        visualPayload: {
          orbit: {
            sectionKicker: 'SCORING DE PRIORISATION · E-AUDIT PLAN',
            headline: 'Importation Excel & classement objectif de l’univers d’audit',
            centerLabel: 'P1–P3',
            centerSub: 'Ranking Multi-Critères',
            iconType: 'bar-chart',
            satelliteIcons: ['spreadsheet', 'sliders'],
            accentTone: 'amber',
            ringItems: [
              { code: 'XLS', label: 'Import Carto', detail: 'Lecture directe matrices Excel' },
              { code: 'SCORE', label: 'Pondération', detail: 'Criticité, ancienneté & incidents' },
              { code: 'RANG', label: 'Classement', detail: 'Priorités P1, P2 & P3 justifiées' },
            ],
          },
          matrix: {
            title: 'Tableau d’arbitrage du Plan Annuel (exemple)',
            subtitle: 'Hiérarchisation par criticité & couverture budgétaire',
            columns: ['Score Risque', 'Budget J/H', 'Décision Plan'],
            rows: [
              {
                label: 'Crédits & Garanties',
                cells: [
                  { text: '22 / 25', tone: 'critical' },
                  { text: '28 j/h', tone: 'info' },
                  { text: 'Retenue T1', tone: 'good' },
                ],
                total: 'Priorité 1',
              },
              {
                label: 'Achats & Marchés',
                cells: [
                  { text: '19 / 25', tone: 'warn' },
                  { text: '22 j/h', tone: 'info' },
                  { text: 'Retenue T2', tone: 'good' },
                ],
                total: 'Priorité 2',
              },
              {
                label: 'Parc & Moyens généraux',
                cells: [
                  { text: '15 / 25', tone: 'warn' },
                  { text: '18 j/h', tone: 'neutral' },
                  { text: 'Non couverte*', tone: 'critical' },
                ],
                total: 'Assumé',
              },
            ],
          },
        },
      },
      {
        id: 'em-cripp-alignment',
        stepTitle: 'Conformité Normes 2010 / 9.4 & Comité d’Audit',
        eyebrow: 'CARACTÉRISTIQUE N°2 · GOUVERNANCE & NORMES',
        title: 'Justification réglementaire et gestion des risques non couverts',
        badgeCode: '03',
        categoryLabel: 'Norme 9.4 CRIPP',
        summary:
          'Conforme aux exigences du CRIPP : présentez au Comité d’Audit les missions retenues ainsi que l’impact explicite des contraintes d’effectifs.',
        caracteristiques: [
          'Structuration conforme à la Norme 2010 (Planification), MPA 2010-1 et Norme 9.4 (Plan d’audit interne).',
          'Édition automatique de la liste des risques critiques non couverts en raison de la capacité limitée.',
          'Génération du référentiel d’audit annuel et du planning prévisionnel par trimestre.',
        ],
        avantages: [
          'Protège la responsabilité du DAI en documentant formellement les arbitrages de ressources avec le Conseil.',
          'Facilite les demandes d’augmentation de budget ou de renfort d’effectif grâce à des preuves chiffrées.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Transparence sur la capacité d’audit',
            description:
              'La Norme 9.4 exige de communiquer au Conseil l’impact de toute limitation de ressources sur la couverture des risques critiques.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'ALIGNEMENT NORMATIF · NORMES 2010 & 9.4',
        visualPayload: {
          orbit: {
            sectionKicker: 'GOUVERNANCE AUDIT · E-AUDIT PLAN',
            headline: 'Cycle complet de planification fondée sur les risques',
            centerLabel: 'Norme 9.4',
            centerSub: 'Plan Annuel CRIPP',
            iconType: 'scale',
            satelliteIcons: ['compass', 'shield'],
            accentTone: 'sky',
            ringItems: [
              { code: '01', label: 'Import Carto', detail: 'Collecte Excel & univers des risques' },
              { code: '02', label: 'Priorisation', detail: 'Cotation et couverture capacitaire' },
              { code: '03', label: 'Comité Audit', detail: 'Validation & risques non couverts' },
            ],
          },
        },
      },
      {
        id: 'em-workprograms',
        stepTitle: 'Génération Référentiel & Programmes Dérivés',
        eyebrow: 'CARACTÉRISTIQUE N°3 · PASSAGE À L’EXÉCUTION',
        title: 'Du plan annuel validé aux programmes de travail prêts à lancer',
        badgeCode: '04',
        categoryLabel: 'Référentiel Audit',
        summary:
          'Ne vous arrêtez pas au planning : générez le référentiel d’audit annuel et pré-construisez les programmes de travail des missions planifiées.',
        caracteristiques: [
          'Production automatique de la fiche de cadrage de chaque mission inscrite au plan.',
          'Association des objectifs d’audit, risques prioritaires et programmes de contrôle préliminaires.',
        ],
        avantages: [
          'Permet aux chefs de mission de démarrer T1/T2 sans délai administratif dès approbation du plan.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Lancement immédiat dans E-audit Pro',
            description:
              'Chaque mission planifiée s’enchaîne naturellement dans E-audit Pro pour son exécution complète.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'PIPELINE · CARTOGRAPHIE EXCEL → PLAN ANNUEL',
        visualPayload: {
          orbit: {
            sectionKicker: 'PASSAGE À L’EXÉCUTION · E-AUDIT PLAN',
            headline: 'Du plan annuel validé aux fiches de cadrage & programmes',
            centerLabel: 'T1–T4',
            centerSub: 'Référentiel Audit',
            iconType: 'git-branch',
            satelliteIcons: ['clipboard-list', 'file-check'],
            accentTone: 'emerald',
            ringItems: [
              { code: 'CADRE', label: 'Fiches Cadrage', detail: 'Objectifs & risques par mission' },
              { code: 'PROG', label: 'Programmes', detail: 'Contrôles préliminaires générés' },
              { code: 'PRO', label: 'Lien E-audit Pro', detail: 'Démarrage immédiat sans ressaisie' },
            ],
          },
          workflow: {
            title: 'Élaboration du Plan Annuel en 4 étapes',
            subtitle: 'Processus automatisé via Menu Démarrer : E-audit plan',
            commandExample: '[Command] = Priorisation des risques',
            steps: [
              { step: '01', title: 'Importation cartographie Excel', detail: 'Chargement des risques bruts, maîtrise et entités' },
              { step: '02', title: 'Cotation & hiérarchisation', detail: 'Scoring objectif et regroupement en missions auditables' },
              { step: '03', title: 'Plan annuel & Risques critiques', detail: 'Édition du planning pondéré et des risques assumés' },
              { step: '04', title: 'Référentiel & Programmes', detail: 'Génération directe des cadres de mission pour les équipes' },
            ],
          },
        },
      },
      {
        id: 'em-coverage',
        stepTitle: 'Répartition & Couverture du Plan Annuel',
        eyebrow: 'CARACTÉRISTIQUE N°4 · ANALYSE DE COUVERTURE',
        title: 'Visualiser l’allocation exacte de vos jours-auditeurs',
        badgeCode: '05',
        categoryLabel: 'Capacité & Allocation',
        summary:
          'Équilibrez le budget temps disponible entre missions critiques obligatoires, missions thématiques et réserve pour missions imprévues.',
        caracteristiques: [
          'Ventilation des jours-hommes disponibles par niveau de criticité de risque.',
          'Réserve dédiée pour les enquêtes spéciales ou demandes urgentes de la Direction Générale.',
        ],
        avantages: [
          'Optimise le taux de réalisation annuel du plan d’audit sans surcharge des équipes.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Tableau de bord de suivi connecté',
            description:
              'Suivez ensuite l’exécution réelle de ce plan toute l’année grâce aux indicateurs de retard et d’avancement.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'ALLOCATION · BUDGET CAPACITAIRE DU PLAN ANNUEL',
        visualPayload: {
          orbit: {
            sectionKicker: 'CAPACITÉ & ALLOCATION · E-AUDIT PLAN',
            headline: 'Arbitrage des jours-auditeurs entre risques critiques & réserve',
            centerLabel: '100 %',
            centerSub: 'Capacité Arbitrée',
            iconType: 'pie-chart',
            satelliteIcons: ['timer', 'scale'],
            accentTone: 'pink',
            ringItems: [
              { code: '48%', label: 'Risques Critiques', detail: 'Priorité absolue du plan annuel' },
              { code: '42%', label: 'Élevés & Réglem.', detail: 'Conformité, QAIP & rotation' },
              { code: '10%', label: 'Réserve Urgence', detail: 'Missions imprévues Direction' },
            ],
          },
          donut: {
            title: 'Répartition cible du plan d’audit par priorité',
            subtitle: 'Allocation recommandée de la capacité annuelle',
            centerValue: '100 %',
            centerCaption: 'Plan arbitré',
            rightSummary: 'Ciblage prioritaire par les risques',
            segments: [
              { name: 'Missions risques Critiques', value: 48, detail: '48 %', color: '#ec4899' },
              { name: 'Missions risques Élevés', value: 30, detail: '30 %', color: '#10b981' },
              { name: 'Missions réglementaires / QAIP', value: 12, detail: '12 %', color: '#0ea5e9' },
              { name: 'Réserve missions urgentes', value: 10, detail: '10 %', color: '#f59e0b' },
            ],
          },
        },
      },
      {
        id: 'em-deliverable',
        stepTitle: 'Synthèse Plan Annuel & Vidéo Démo',
        eyebrow: 'CARACTÉRISTIQUE N°5 · EXEMPLE DE LIVRABLE',
        title: 'Tableau de synthèse prêt pour présentation au Comité d’Audit',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Consultez un extrait réel de synthèse générée par E-Audit Plan et expérimentez la priorisation des risques dans l’Atelier.',
        caracteristiques: [
          'Tableaux clairs : rang de priorité, processus, score, justification, trimestres et ressources.',
          'Commande associée : [Command] = Priorisation des risques.',
        ],
        avantages: [
          'Qualité de présentation exécutive immédiate sans retraitement graphique manuel.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Démonstration vidéo incluse',
            description:
              'Consultez la vidéo complète dans la fenêtre de présentation du logiciel pour voir l’import Excel en action.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU LIVRABLE RÉEL · E-AUDIT PLAN',
        visualPayload: {
          orbit: {
            sectionKicker: 'SYNTHÈSE COMITÉ · E-AUDIT PLAN',
            headline: 'Tableau exécutif prêt pour validation en Comité d’Audit',
            centerLabel: 'Comité',
            centerSub: 'Normes 2010 & 9.4',
            iconType: 'file-check',
            satelliteIcons: ['play-circle', 'compass'],
            accentTone: 'emerald',
            ringItems: [
              { code: '1 MIN', label: 'Synthèse Plan', detail: 'Génération sans retraitement manuel' },
              { code: 'ASSUMÉ', label: 'Risques Écartés', detail: 'Traçabilité des limitations budget' },
              { code: 'VIDEO', label: 'Démo Vidéo', detail: 'Import Excel illustré étape par étape' },
            ],
          },
          deliverable: {
            title: 'Synthèse de plan annuel d’audit par les risques',
            subtitle: 'Capture réelle du livrable E-Audit Plan',
            caption:
              'Priorisation structurée conforme aux Normes 2010 et 9.4 avec identification des risques critiques.',
            formats: ['Plan annuel Excel/Word', 'Synthèse Comité', 'PDF archivé'],
            commandUsed: '[Command] = Priorisation des risques',
          },
        },
      },
    ],
  },

  'e-revision': {
    softwareId: 'e-revision',
    monogram: 'ER',
    accentHex: '#8B0000',
    headline: 'E-Audit Révision · Fonctionnalités & Avantages',
    subheadline: 'Révision comptable, CAC & contrôle interne comptable · 25 cycles · 253 feuilles · 966 contrôles',
    keyCharacteristicsSummary: [
      '25 cycles comptables couvrant 3 secteurs : 123 feuilles de base (480 contrôles), 64 banque (260 contrôles), 66 assurance (226 contrôles)',
      'Planification (Design DD155, Implémentation, Matrice R1/R2/R3), Revue analytique & Programme de contrôle (AA, BB, CC, DD)',
      'Génération automatique des Lead Balance et Leadsheet par import des balances N / N-1',
      'Mode Papier de travail complet : X-Ref verticaux/horizontaux/libres, schémas de calcul, totalisation & revue manager en direct',
    ],
    keyAdvantagesSummary: [
      'Corriger les anomalies comptables avant le passage du CAC ou accélérer drastiquement les missions de commissariat aux comptes',
      'Revue manager en temps réel permettant de débloquer les juniors sans attendre la fin de mission',
      'Dossier de mission (exercice) et dossier permanent séparés dans une piste d’audit normée SYSCOHADA révisé',
    ],
    slides: [
      {
        id: 'er-overview',
        stepTitle: 'Caractéristiques & Avantages clés',
        eyebrow: 'VUE EXÉCUTIVE · RÉVISION COMPTABLE & CAC',
        title: 'Le référentiel complet d’audit comptable, financier & CAC',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'Conçu pour les auditeurs financiers, directions comptables préparant l’arrêté annuel et commissaires aux comptes : une méthodologie cabinet complète intégrant balances, feuilles de test et revue manager temps réel.',
        caracteristiques: [
          'Couverture exceptionnelle : 25 cycles comptables, 253 feuilles de test et 966 contrôles (Tout secteur, Banque et Assurance).',
          'Importation directe des balances générales N et N-1 générant instantanément Lead Balance et Leadsheets avec variations.',
          'Mode Papier de travail professionnel : renvois X-Ref (verticaux, horizontaux, libres), schémas de calcul, pointages, signatures et totalisation.',
          'Double architecture : Dossier de mission (exercice en cours) + Dossier permanent (données durables) + Revue manager en direct.',
        ],
        avantages: [
          'Identifie et corrige les erreurs de clôture comptable avant l’arrivée du commissaire aux comptes.',
          'Accélère les missions de commissariat aux comptes grâce aux feuilles de test prêtes à l’emploi.',
          'Le manager suit en temps réel l’avancement et valide chaque feuille sans attendre la fin de mission.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Cohérence Feuille de couverture',
            description:
              'Écart = 0 → Assertion vide, pointages « + » et Conclusion « Satisfaisant ». En cas d’écart > 0, les ajustements et FRAP sont documentés.',
          },
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Référentiel SYSCOHADA révisé',
            description:
              'Toutes les rubriques (Immobilisations, Stocks CUMP CC145, Clients, Trésorerie, Dettes, Capitaux) respectent les normes comptables en vigueur.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · FEATURES E-AUDIT RÉVISION',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-AUDIT RÉVISION · ARCHITECTURE DES FEATURES',
            headline: '25 cycles comptables, leadsheets & révision SYSCOHADA',
            centerLabel: '966',
            centerSub: 'Contrôles · 253 FT',
            iconType: 'spreadsheet',
            satelliteIcons: ['calculator', 'user-check'],
            accentTone: 'crimson',
            ringItems: [
              {
                code: '01 · 25 CYCLES',
                label: 'Base · Banque · Assur.',
                detail: '253 feuilles de travail sectorielles prêtes.',
              },
              {
                code: '02 · AA–DD',
                label: 'Feuilles Maîtresses',
                detail: 'Contrôle écarts N/N-1 & assertions SYSCOHADA.',
              },
              {
                code: '03 · DOSSIER',
                label: 'Audit & CAC',
                detail: 'Synthèse des ajustements, pointages & FRAP.',
              },
            ],
          },
          kpis: [
            {
              label: 'Cycles & Secteurs',
              value: '25 / 3',
              sublabel: 'Base, Banque & Assurance couverts',
              accent: 'pink',
            },
            {
              label: 'Feuilles de test',
              value: '253',
              sublabel: '123 Base · 64 Banque · 66 Assurance',
              accent: 'sky',
            },
            {
              label: 'Contrôles détaillés',
              value: '966',
              sublabel: '480 Base · 260 Banque · 226 Assur.',
              accent: 'emerald',
            },
            {
              label: 'Codes programmes',
              value: 'AA–DD',
              sublabel: 'Design DD155, Leadsheet & Tests',
              accent: 'amber',
            },
          ],
        },
      },
      {
        id: 'er-sectors',
        stepTitle: '25 Cycles · Tout Secteur, Banque & Assurance',
        eyebrow: 'CARACTÉRISTIQUE N°1 · COUVERTURE SECTORIELLE',
        title: '966 contrôles spécialisés sur 3 univers comptables complets',
        badgeCode: '02',
        categoryLabel: '3 Secteurs Couverts',
        summary:
          'Disposez d’un jeu complet de feuilles de travail adaptées aussi bien aux entreprises commerciales et industrielles qu’aux établissements bancaires et compagnies d’assurance.',
        caracteristiques: [
          'Tout secteur (123 feuilles · 480 contrôles) : Immobilisations, Stocks, Achats-Fournisseurs, Ventes-Clients, Trésorerie, Paie, Impôts.',
          'Secteur Banque (64 feuilles · 260 contrôles) : Opérations interbancaires, Crédits clientèle, Provisions, Ratios prudentiels.',
          'Secteur Assurance (66 feuilles · 226 contrôles) : Primes émises, Provisions techniques, Sinistres, Réassurance.',
        ],
        avantages: [
          'Zéro bricolage sur des feuilles généralistes lors d’un mandat bancaire ou assurance.',
          'Standardise la démarche d’audit comptable à travers tous les portefeuilles clients ou filiales.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: '25 cycles comptables prêts à lancer',
            description:
              'Chaque cycle possède ses propres feuilles de planification, revue analytique et tests de substance.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'VENTILATION · 966 CONTRÔLES PAR SECTEUR',
        visualPayload: {
          orbit: {
            sectionKicker: '3 SECTEURS COMPTABLES · E-AUDIT RÉVISION',
            headline: '966 contrôles répartis sur Base, Banque et Assurance',
            centerLabel: '25 / 3',
            centerSub: '25 Cycles · 3 Secteurs',
            iconType: 'pie-chart',
            satelliteIcons: ['building', 'spreadsheet'],
            accentTone: 'pink',
            ringItems: [
              { code: 'BASE', label: 'Tout Secteur', detail: '123 feuilles · 480 contrôles' },
              { code: 'BANQ', label: 'Secteur Banque', detail: '64 feuilles · 260 contrôles' },
              { code: 'ASSU', label: 'Assurance', detail: '66 feuilles · 226 contrôles' },
            ],
          },
          donut: {
            title: 'Répartition des 966 contrôles de révision',
            subtitle: '253 feuilles de travail réparties sur 3 secteurs',
            centerValue: '966',
            centerCaption: 'Contrôles',
            rightSummary: '253 feuilles prêtes à l’emploi',
            segments: [
              { name: 'Base Tout Secteur (123 feuilles)', value: 480, detail: '49.7 %', color: '#ec4899' },
              { name: 'Banque & Établissements (64 feuilles)', value: 260, detail: '26.9 %', color: '#0ea5e9' },
              { name: 'Assurance & Réassurance (66 feuilles)', value: 226, detail: '23.4 %', color: '#10b981' },
            ],
          },
        },
      },
      {
        id: 'er-leadbalance',
        stepTitle: 'Lead Balance, Leadsheet & Revue Analytique',
        eyebrow: 'CARACTÉRISTIQUE N°2 · IMPORT BALANCES N / N-1',
        title: 'Génération automatique des feuilles maîtresses et variations',
        badgeCode: '03',
        categoryLabel: 'Lead Balance',
        summary:
          'Importez vos balances N et N-1 : E-Audit Révision génère instantanément la Lead Balance globale et chaque Leadsheet par cycle avec calcul des écarts.',
        caracteristiques: [
          'Importation directe des balances générales comparatives N et N-1.',
          'Calcul automatique des variations en valeur absolue et en pourcentage par poste.',
          'Liaison directe entre les soldes de la Leadsheet et les feuilles de contrôle détaillées (AA, BB, CC, DD).',
        ],
        avantages: [
          'Économise des heures de retraitement Excel lors de chaque clôture ou intérim.',
          'Met immédiatement en exergue les variations inhabituelles exigeant une justification comptable.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Codes méthodologiques AA, BB, CC, DD',
            description:
              'DD155 (Design), DD040 (Implémentation), CC145 (Valorisation CUMP), AA/BB (Tests de validation des soldes et cut-off).',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'CHAÎNE DE RÉVISION · BALANCE N/N-1 → CONCLUSION',
        visualPayload: {
          orbit: {
            sectionKicker: 'LEAD BALANCE & ANALYTIQUE · E-AUDIT RÉVISION',
            headline: 'Import balances N / N-1, Leadsheets & contrôles AA–DD',
            centerLabel: 'N / N-1',
            centerSub: 'Lead Balance Auto',
            iconType: 'calculator',
            satelliteIcons: ['spreadsheet', 'file-search'],
            accentTone: 'sky',
            ringItems: [
              { code: 'LEAD', label: 'Leadsheets', detail: 'Variations valeur & % automatiques' },
              { code: 'CC145', label: 'Tests CUMP', detail: 'Rapprochements, cut-off & stocks' },
              { code: 'DD155', label: 'Design', detail: 'Conception & implémentation amont' },
            ],
          },
          workflow: {
            title: 'Cycle complet d’un dossier de révision comptable',
            subtitle: 'De la planification Design DD155 à la feuille de couverture finale',
            commandExample: '[Command] = /feuille couverture  |  [Cycle] = Stocks  |  [Ref] = CC145',
            steps: [
              { step: '01', title: 'Planification & Design (DD155)', detail: 'Évaluation de conception, implémentation et matrice R1/R2/R3' },
              { step: '02', title: 'Import Balance → Lead Balance', detail: 'Génération des Leadsheets N vs N-1 et revue analytique' },
              { step: '03', title: 'Feuilles de test AA/BB/CC/DD', detail: 'Tests CUMP CC145, rapprochements, cut-off & circularisations' },
              { step: '04', title: 'Revue Manager & Couverture', detail: 'Signature, X-Ref, validation en direct et export Word/PDF' },
            ],
          },
        },
      },
      {
        id: 'er-workpaper',
        stepTitle: 'Mode Papier de Travail, X-Ref & Matrice R1/R2/R3',
        eyebrow: 'CARACTÉRISTIQUE N°3 · TRAÇABILITÉ CABINET',
        title: 'Schémas de calcul, renvois croisés X-Ref et légendes normalisées',
        badgeCode: '04',
        categoryLabel: 'Papier de Travail',
        summary:
          'Documentez chaque feuille de travail avec la rigueur d’un grand cabinet : renvois croisés verticaux/horizontaux/libres, schémas de calcul, pointages et signature.',
        caracteristiques: [
          'Outils X-Ref complets : renvois verticaux (totaux), horizontaux (tableaux liés) et libres entre feuilles du dossier.',
          'Schéma de calcul explicite, totalisation automatique et légendes normalisées de pointage (« + », écart, justificatif).',
          'Matrice de contrôle R1 / R2 / R3 et séparation stricte entre Dossier de mission et Dossier permanent.',
        ],
        avantages: [
          'Dossiers de travail irréprochables lors des contrôles qualité (ordre des experts / H3C / pairs).',
          'Capitalisation durable des documents permanents (statuts, baux, contrats clés) d’un exercice sur l’autre.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Dossier Permanent vs Dossier de Mission',
            description:
              'Évitez de redemander chaque année les mêmes pièces durables tout en gardant un dossier annuel parfaitement clôturé.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'MATRICE CONTRÔLE COMPTABLE · DESIGN & TESTS',
        visualPayload: {
          orbit: {
            sectionKicker: 'PAPIER DE TRAVAIL · E-AUDIT RÉVISION',
            headline: 'Renvois croisés X-Ref, schémas de calcul & matrice R1/R2/R3',
            centerLabel: 'X-Ref',
            centerSub: 'Dossier Normé CAC',
            iconType: 'folder-git',
            satelliteIcons: ['grid', 'file-check'],
            accentTone: 'emerald',
            ringItems: [
              { code: 'X-REF', label: 'Renvois Croisés', detail: 'Verticaux, horizontaux & libres' },
              { code: 'R1–R3', label: 'Matrice Risque', detail: 'Design DD155 & contrôles substance' },
              { code: 'PERM', label: 'Double Dossier', detail: 'Mission annuelle + Permanent' },
            ],
          },
          matrix: {
            title: 'Couverture intégrée Planification → Contrôle de substance',
            subtitle: 'Articulation des codes feuilles dans un cycle comptable',
            columns: ['Phase', 'Références', 'Rôle'],
            rows: [
              {
                label: 'Design & Implémentation',
                cells: [
                  { text: 'Planification', tone: 'info' },
                  { text: 'DD155 · DD040', tone: 'info' },
                  { text: 'Risques & R1/R2/R3', tone: 'good' },
                ],
                total: 'Amont',
              },
              {
                label: 'Lead & Revue Analytique',
                cells: [
                  { text: 'Cadrage N/N-1', tone: 'info' },
                  { text: 'Lead Balance', tone: 'good' },
                  { text: 'Variations & seuils', tone: 'good' },
                ],
                total: 'Pivot',
              },
              {
                label: 'Tests de Substance',
                cells: [
                  { text: 'Exécution', tone: 'warn' },
                  { text: 'AA · BB · CC145', tone: 'info' },
                  { text: 'X-Ref & Couverture', tone: 'good' },
                ],
                total: 'Preuve',
              },
            ],
          },
        },
      },
      {
        id: 'er-realtime-review',
        stepTitle: 'Revue Manager en Temps Réel & Export',
        eyebrow: 'CARACTÉRISTIQUE N°4 · SUPERVISION DIRECTE',
        title: 'Débloquer les juniors en direct sans attendre la fin de mission',
        badgeCode: '05',
        categoryLabel: 'Revue Manager',
        summary:
          'Activez la revue manager directement sur les feuilles de travail en cours afin de commenter, corriger et valider en continu.',
        caracteristiques: [
          'Mode Revue Manager activable instantanément ([Revue] = Activate) sur chaque papier de travail.',
          'Suivi des notes de revue, réponses du collaborateur et statut de clôture par feuille.',
          'Export automatisé des synthèses et recommandations de contrôle interne comptable en Word ou PDF.',
        ],
        avantages: [
          'Supprime les goulots d’étranglement de fin de mission avant signature du rapport.',
          'Réduit les erreurs récurrentes des auditeurs juniors dès les premiers jours d’intervention.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Parcours manager 4 semaines',
            description:
              'Guide → Méthodologie → Démo → Mission réelle : le manager suit chaque matin les avancées directement dans le dossier.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'ARCHITECTURE DOSSIER · REVUE EN TEMPS RÉEL',
        visualPayload: {
          orbit: {
            sectionKicker: 'SUPERVISION CABINET · E-AUDIT RÉVISION',
            headline: 'Collaboration continue entre préparateur, senior et manager',
            centerLabel: 'Direct',
            centerSub: 'Revue Manager Live',
            iconType: 'user-check',
            satelliteIcons: ['spreadsheet', 'check-circle'],
            accentTone: 'amber',
            ringItems: [
              { code: 'P1', label: 'Préparateur', detail: 'Import balances, pointages & X-Ref' },
              { code: 'P2', label: 'Revue Manager', detail: 'Notes de revue en direct & déblocage' },
              { code: 'P3', label: 'Clôture', detail: 'Feuille couverture & export Word/PDF' },
            ],
          },
        },
      },
      {
        id: 'er-deliverable',
        stepTitle: 'Aperçu Lead Balance & Vidéos Démo (4)',
        eyebrow: 'CARACTÉRISTIQUE N°5 · LIVRABLE RÉEL',
        title: 'Lead Balance & feuilles de test conformes au format cabinet',
        badgeCode: '06',
        categoryLabel: 'Livrable & Atelier',
        summary:
          'Visualisez une Lead Balance réelle produite par E-Audit Révision et testez les scénarios DD155, DD040 et CC145 dans l’Atelier.',
        caracteristiques: [
          'Tableaux comparatifs N / N-1, variations %, références croisées et statut de revue.',
          '4 vidéos pas-à-pas incluses dans la présentation complète du logiciel.',
        ],
        avantages: [
          'Prêt pour le contrôle interne avant CAC et les missions de commissariat aux comptes.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: '3 exercices officiels prêts dans l’Atelier',
            description:
              'Testez immédiatement Design DD155, Implémentation DD040 et valorisation CUMP CC145 en un clic.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'APERÇU LIVRABLE RÉEL · LEAD BALANCE',
        visualPayload: {
          orbit: {
            sectionKicker: 'ATELIER & VIDÉOS CAC · E-AUDIT RÉVISION',
            headline: 'Lead Balance réelle & 3 exercices SYSCOHADA prêts à tester',
            centerLabel: '4 Vidéos',
            centerSub: 'DD155 · DD040 · CC145',
            iconType: 'file-check',
            satelliteIcons: ['play-circle', 'calculator'],
            accentTone: 'crimson',
            ringItems: [
              { code: 'EX 1', label: 'Design DD155', detail: 'Évaluation de conception du contrôle' },
              { code: 'EX 2', label: 'Stocks CC145', detail: 'Test de valorisation CUMP SYSCOHADA' },
              { code: 'COUV', label: 'Couverture', detail: 'Synthèse écarts, X-Ref & conclusion' },
            ],
          },
          deliverable: {
            title: 'Lead Balance & feuille de couverture comptable',
            subtitle: 'Capture réelle extraite d’E-Audit Révision',
            caption:
              'Comparatif N / N-1 automatisé avec écarts, renvois X-Ref et zone de conclusion pour revue manager.',
            formats: ['Lead Balance', 'Feuilles AA–DD', 'Export Word / PDF'],
            commandUsed: '[Command] = /feuille couverture',
          },
        },
      },
    ],
  },
};

export function getSoftwareFeatureShowcase(softwareId: SoftwareId): SoftwareFeatureShowcase {
  return SOFTWARE_FEATURES_MAP[softwareId];
}
