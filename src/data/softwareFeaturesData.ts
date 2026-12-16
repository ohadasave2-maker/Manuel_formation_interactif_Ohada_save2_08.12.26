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
    subheadline:
      'Suite complète de préparation CIA en français · 19 modules spécialisés (1 fiche dédiée par fonctionnalité)',
    keyCharacteristicsSummary: [
      'Cours FR GIAS 2025, QCM commentés, Triple Modélisation (SVG, 3D Three.js, Paper.js), E-learning Audio HD, Mode Dynamique API n8n & Espace Vidéos Login',
      'Mind Maps Sections A–D, Diagnostic initial 30 Q, Smart Quiz Builder, Indice ReadySCORE /750 & Tuteur IA contextuel « Explique-moi cette question »',
      'Flashcards SM-2 (Anki), Carnet d’erreurs à purge 2/2 & Planificateur dynamique Study Planner (J-XX)',
      'Examen Blanc 125 Q (Flag & Strikeout), Révision pré-soumission, Dashboard CIA & Stats descriptives, Toolbox & Chrono, Paramètres des switchs & Mes Notes',
    ],
    keyAdvantagesSummary: [
      'Une fiche claire et complète pour chacun des 19 outils développés pour l’examen CIA, sans aucun regroupement approximatif',
      'Couverture de bout en bout : assimilation multimodale, diagnostic, élimination des faiblesses, ancrage SM-2 et simulation Pearson VUE',
      'Accès direct en 1 clic depuis chaque fiche vers le module CIA correspondant dans l’application',
    ],
    slides: [
      {
        id: 'ci-overview',
        stepTitle: 'Vue d’ensemble · Suite E-CIA Exam',
        eyebrow: 'VUE EXÉCUTIVE · CERTIFICATION CIA EN FRANÇAIS',
        title: 'Tout l’écosystème développé pour réussir l’examen CIA au 1er essai',
        badgeCode: '01',
        categoryLabel: 'Synthèse Logiciel',
        summary:
          'E-CIA Exam réunit 19 outils spécialisés dans une architecture unifiée : chaque fonctionnalité dispose désormais de sa propre fiche dédiée dans ce parcours pour explorer précisément son rôle et y accéder en un clic.',
        caracteristiques: [
          'Apprentissage & Médias : Cours FR & QCM (105 fiches), Triple Modélisation SVG/3D/Paper, Audio HD & Scripts, Mode Dynamique n8n et Vidéos CIA (Page Login).',
          'Évaluation & Coaching : Mind Maps A–D, Diagnostic 30 Q, Smart Quiz Builder, Indice ReadySCORE /750 et Tuteur IA « Explique-moi cette question ».',
          'Ancrage & Discipline : Flashcards SM-2 (Anki), Carnet d’erreurs (Purge 2/2) et Study Planner dynamique (J-XX).',
          'Passage & Pilotage : Examen Blanc 125 Q (Flag/Strikeout), Révision pré-soumission, Dashboard CIA, Toolbox & Chrono, Paramètres Switchs et Mes Notes.',
        ],
        avantages: [
          'Zéro outil externe requis : chaque composant alimente en temps réel votre ReadySCORE /750 et votre Dashboard CIA.',
          'Navigation fluide d’une fonctionnalité à l’autre via le menu coulissant (20 fiches dédiées) et la barre de progression.',
          'Lancement immédiat du module réel correspondant depuis le bouton d’action contextuel de chaque fiche.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Seuil cible · ReadySCORE ≥ 600 / 750',
            description:
              'Chaque QCM de cours, Diagnostic 30 Q, Smart Quiz et Examen Blanc met à jour votre score prédictif pondéré A (35 %), B (20 %), C (30 %) et D (15 %).',
          },
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Parcours détaillé · 1 fiche par fonctionnalité',
            description:
              'Utilisez « Menu fonctionnalités » ou « Suivant » pour inspecter individuellement chacune des 19 fonctionnalités CIA.',
          },
        ],
        visualType: 'kpi-grid',
        visualHeaderLabel: 'ICÔNE DYNAMIQUE · ÉCOSYSTÈME E-CIA EXAM',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · 19 OUTILS SPÉCIALISÉS',
            headline: 'Cours 3D, Audio, n8n, Mind Maps, IA Newt™, SM-2, Vault & Pearson VUE',
            centerLabel: '19',
            centerSub: 'Features CIA',
            iconType: 'award',
            satelliteIcons: ['brain', 'book-open'],
            accentTone: 'pink',
            ringItems: [
              {
                code: '01 · COURS',
                label: 'Cours, 3D & Audio',
                detail: 'Fiches FR, Three.js 3D, Audio HD, n8n & Vidéos.',
              },
              {
                code: '02 · PREP',
                label: 'IA, Quiz & SM-2',
                detail: 'Mind Maps, 30 Q, Smart Quiz, ReadySCORE & Vault.',
              },
              {
                code: '03 · EXAM',
                label: 'Pearson & Stats',
                detail: '125 Q, Pré-revue, Dashboard, Toolbox & Notes.',
              },
            ],
          },
          kpis: [
            {
              label: 'Banque d’entraînement',
              value: '3 000 Q&R',
              sublabel: 'Fiches FR GIAS 2025, Modélisations 3D & Audio HD',
              accent: 'pink',
            },
            {
              label: 'Modules Prep dédiés',
              value: '9 Outils IA',
              sublabel: 'Mind Maps, Diagnostic 30 Q, Smart Quiz, SM-2 & Vault',
              accent: 'sky',
            },
            {
              label: 'Simulateur officiel',
              value: '125 Q · 2 h 30',
              sublabel: 'Flag, Strikeout, Révision pré-soumission & ReadySCORE',
              accent: 'emerald',
            },
            {
              label: 'Pilotage & Confort',
              value: 'D3 · Switchs · Notes',
              sublabel: 'Dashboard CIA, Chrono, YouTube épuré & Cahier de notes',
              accent: 'amber',
            },
          ],
        },
      },

      {
        id: 'ci-cours-qcm',
        stepTitle: 'Cours intégral FR & QCM commentés (GIAS 2025)',
        eyebrow: 'FEATURE 01 · RÉFÉRENTIEL PÉDAGOGIQUE EN FRANÇAIS',
        title: '105 fiches de cours structurées & QCM commentés conformes GIAS 2025',
        badgeCode: '02',
        categoryLabel: 'Cours & QCM',
        summary:
          'Maîtrisez l’intégralité du programme CIA (Parties 1 à 3) en français avec rubriques normalisées, recherche instantanée, filtres Cours/QCM et mode de correction Immédiat ou Plus tard.',
        caracteristiques: [
          '105 fiches classées par domaines et chapitres (A1 à D4) selon les Normes Internationales d’Audit Interne GIAS 2025.',
          'Structure homogène par fiche : Définition, Enjeux opérationnels, Portée pratique, Lien avec les normes et Pièges d’examen.',
          'Double mode de restitution QCM : correction « Immédiat » après chaque clic ou « Plus tard » en fin de série pour simuler l’effort continu.',
          'Barre de recherche plein texte sur les normes, notions et numéros de fiches + mémorisation automatique des lectures.',
        ],
        avantages: [
          'Supprime la barrière linguistique des manuels exclusivement anglophones tout en conservant la terminologie officielle IIA.',
          'Permet d’alterner instantanément théorie normative et validation pratique sur QCM.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Astuce résultat « Immédiat » vs « Plus tard »',
            description:
              'Utilisez « Immédiat » lors de la première découverte d’un chapitre, puis passez en « Plus tard » lors des révisions actives.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · COURS FR & QCM GIAS 2025',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · COURS INTÉGRAL & QCM',
            headline: '105 fiches structurées, recherche instantanée & correction flexible',
            centerLabel: '105',
            centerSub: 'Fiches & QCM FR',
            iconType: 'book-open',
            satelliteIcons: ['file-search', 'check-circle'],
            accentTone: 'pink',
            ringItems: [
              { code: 'A1–D4', label: 'Normes GIAS', detail: 'Programme complet classé par chapitre' },
              { code: 'RUBR.', label: '5 Rubriques', detail: 'Définition, Enjeux, Portée & Pièges' },
              { code: 'QCM', label: '2 Modes', detail: 'Correction Immédiate ou Différée' },
            ],
          },
        },
      },

      {
        id: 'ci-modelisations-3d',
        stepTitle: 'Triple Modélisation interactive (SVG · 3D Three.js · Paper.js)',
        eyebrow: 'FEATURE 02 · VISUALISATION SPATIALE & SCHÉMAS ANIMÉS',
        title: 'Comprendre visuellement chaque norme en SVG, 3D Three.js et Paper.js',
        badgeCode: '03',
        categoryLabel: 'Modélisations 3D',
        summary:
          'Le moteur CiaMotionPanel génère pour les fiches de cours et QCM trois vues animées complémentaires — schéma vectoriel SVG, scène 3D orientable Three.js et diagramme Paper.js — afin de visualiser les relations de gouvernance et de contrôle.',
        caracteristiques: [
          'Mode SVG vectoriel : diagrammes nets et annotés (Modèle des Trois Lignes, cycle QAIP, cartographie des rôles).',
          'Mode 3D Three.js : scène WebGL interactive permettant de faire pivoter l’architecture conceptuelle dans l’espace.',
          'Mode Paper.js : animation dynamique de flux et d’interactions entre Conseil, Direction Générale, 2e ligne et Audit Interne.',
        ],
        avantages: [
          'Transforme les concepts théoriques complexes des normes GIAS 2025 en modèles mentaux visuels mémorables.',
          'Accélère la rétention pour les profils visuels sans quitter la fiche de cours ou le QCM en cours.',
        ],
        guides: [
          {
            dotColor: '#a855f7',
            labelColorClass: 'text-violet-400',
            title: 'Sélecteur SVG · 3D · Paper sur chaque fiche modélisée',
            description:
              'Cliquez sur l’onglet de modélisation de votre choix en haut du panneau visuel pour passer instantanément en 3D.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · TRIPLE MODÉLISATION 3D / SVG / PAPER',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · MOTEUR CIAMOTIONPANEL',
            headline: 'Trois moteurs graphiques intégrés aux cours et QCM',
            centerLabel: '3 VUES',
            centerSub: 'SVG · 3D · Paper',
            iconType: 'layers',
            satelliteIcons: ['compass', 'network'],
            accentTone: 'violet',
            ringItems: [
              { code: 'SVG', label: 'Vectoriel', detail: 'Schémas analytiques haute précision' },
              { code: '3D', label: 'Three.js WebGL', detail: 'Scènes spatiales interactives' },
              { code: 'PAPER', label: 'Paper.js Live', detail: 'Flux animés et dynamiques' },
            ],
          },
        },
      },

      {
        id: 'ci-elearning-audio',
        stepTitle: 'E-learning Audio HD, Script formateur & Auto-Advance',
        eyebrow: 'FEATURE 03 · APPRENTISSAGE AUDIO & MAINS LIBRES',
        title: 'Narration audio HD, transcription formateur & défilement automatique',
        badgeCode: '04',
        categoryLabel: 'E-learning Audio',
        summary:
          'Activez la lecture audio guidée sur n’importe quelle fiche CIA (y compris en plein écran) avec barre de progression, affichage optionnel du script formateur et passage automatique à la fiche suivante.',
        caracteristiques: [
          'Lecteur ElearningAudioBar intégré en haut de l’espace de cours et dans le carrousel plein écran.',
          'Option « Script audio CIA » affichant en synchronisation la transcription complète du formateur sous le lecteur.',
          'Switch « Défilement auto des fiches » (Auto-Advance) passant automatiquement au module suivant à la fin de l’audio.',
          'Sélecteur de média Audio / Vidéo (préparé pour les capsules synchronisées).',
        ],
        avantages: [
          'Permet d’écouter tout un chapitre CIA en mobilité ou sans fatigue oculaire tout en conservant le rythme.',
          'Synchronisation parfaite entre lecture vocale, script écrit et progression enregistrée.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Activation directe depuis Outils → Toolbox CIA',
            description:
              'Activez ou masquez Audio guidé CIA, Script audio et Défilement auto depuis le menu Outils ou les Paramètres des switchs.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · E-LEARNING AUDIO HD & SCRIPTS',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · LECTEUR AUDIO FORMATEUR',
            headline: 'Voix HD, transcription synchronisée & enchaînement automatique',
            centerLabel: 'AUDIO',
            centerSub: 'Script + Auto',
            iconType: 'play-circle',
            satelliteIcons: ['book-open', 'timer'],
            accentTone: 'sky',
            ringItems: [
              { code: 'HD', label: 'Voix Guidée', detail: 'Lecture fluide sur chaque fiche CIA' },
              { code: 'TEXTE', label: 'Script Live', detail: 'Transcription formateur dépliable' },
              { code: 'AUTO', label: 'Auto-Advance', detail: 'Enchaînement continu des fiches' },
            ],
          },
        },
      },

      {
        id: 'ci-mode-dynamique-n8n',
        stepTitle: 'Mode Dynamique · API & Webhooks n8n',
        eyebrow: 'FEATURE 04 · CONNEXION TEMPS RÉEL EXTERNE',
        title: 'Synchroniser des banques de cours & QCM vivantes via API webhook n8n',
        badgeCode: '05',
        categoryLabel: 'Mode Dynamique n8n',
        summary:
          'En complément du Mode Statique embarqué hors-ligne, le Mode Dynamique connecte E-CIA Exam à votre endpoint webhook n8n pour charger en direct de nouveaux cours, QCM ou mises à jour documentaires.',
        caracteristiques: [
          'Endpoint webhook n8n configurable et mémorisé localement (eaudit_cia_n8n_endpoint_v1) avec bouton de rafraîchissement.',
          'Normalisation automatique des payloads JSON n8n (normalizeDynamicCiaPayload) vers l’interface native Cours/QCM.',
          'Bascule en 1 clic entre Mode Statique (230+ contenus embarqués) et Mode Dynamique temps réel.',
        ],
        avantages: [
          'Évolutivité illimitée : ajoutez de nouvelles séries Parties 2 et 3 ou des cas sectoriels sans redéployer l’application.',
          'Réutilisation immédiate de toute votre infrastructure d’automatisation n8n et de vos bases documentaires.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Accessible depuis la barre E-CIA ou Navigation',
            description:
              'Cliquez sur « Mode dynamique · API n8n » dans l’en-tête E-CIA EXAM ou via Navigation → E-CIA EXAM · Dynamique.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · MODE DYNAMIQUE API N8N',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · FLUX API N8N',
            headline: 'Réception de chapitres & quiz dynamiques via webhook n8n',
            centerLabel: 'API n8n',
            centerSub: 'Flux Live JSON',
            iconType: 'database',
            satelliteIcons: ['radar', 'folder-git'],
            accentTone: 'emerald',
            ringItems: [
              { code: 'URL', label: 'Webhook n8n', detail: 'Endpoint configurable & mémorisé' },
              { code: 'NORM', label: 'Normalisation', detail: 'Mapping auto vers Cours & QCM' },
              { code: 'SYNC', label: 'Mise à jour', detail: 'Actualisation immédiate en session' },
            ],
          },
          workflow: {
            title: 'Pipeline d’alimentation dynamique via n8n',
            subtitle: 'Connexion temps réel sans redéploiement applicatif',
            commandExample: 'E-CIA EXAM → Mode dynamique · API n8n → Chargement Webhook',
            steps: [
              { step: '01', title: 'Configuration de l’URL n8n', detail: 'Saisie et sauvegarde de l’endpoint webhook dans votre navigateur' },
              { step: '02', title: 'Requête HTTP temps réel', detail: 'Appel sécurisé du workflow n8n pour récupérer les fiches' },
              { step: '03', title: 'Normalisation du payload', detail: 'Conversion automatique vers le format Cours & QCM E-CIA' },
              { step: '04', title: 'Affichage & Suivi unifiés', detail: 'Utilisation immédiate avec recherche et collecte Dashboard' },
            ],
          },
        },
      },

      {
        id: 'ci-video-login',
        stepTitle: 'Espace Vidéos CIA & Page Login authentifiée',
        eyebrow: 'FEATURE 05 · PORTAIL VIDÉO CLIENT DÉDIÉ',
        title: 'Authentification dédiée & accès aux vidéos de formation CIA',
        badgeCode: '06',
        categoryLabel: 'Vidéos & Page Login',
        summary:
          'Un espace dédié accessible via une Page Login authentifiée (CiaLoginView) permet aux candidats inscrits de consulter les capsules vidéo explicatives du programme CIA.',
        caracteristiques: [
          'Écran de connexion dédié CiaLoginView avec gestion de session utilisateur authentifiée (ClientUser).',
          'Interface vidéo intégrée à l’environnement E-CIA EXAM pour retrouver cours illustrés et synthèses filmées.',
          'Séparation nette entre les ressources documentaires ouvertes et l’espace vidéo réservé aux inscrits.',
        ],
        avantages: [
          'Offre une expérience de plateforme e-learning professionnelle avec contrôle d’accès pour vos cohortes.',
          'Accessible directement depuis Navigation → E-CIA EXAM · Vidéos (Page Login) ou depuis les onglets E-CIA.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Entrée directe « Vidéos CIA (Page Login) »',
            description:
              'Retrouvez cet espace dans le menu déroulant Navigation globale et dans la barre d’onglets de E-CIA Statique.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · ESPACE VIDÉOS & PAGE LOGIN',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · PORTAIL VIDÉOS CLIENT',
            headline: 'Page Login dédiée pour le catalogue vidéo de préparation CIA',
            centerLabel: 'VIDÉOS',
            centerSub: 'Accès Login CIA',
            iconType: 'user-check',
            satelliteIcons: ['play-circle', 'shield'],
            accentTone: 'crimson',
            ringItems: [
              { code: 'AUTH', label: 'Page Login', detail: 'Portail de connexion CiaLoginView' },
              { code: 'MEDIA', label: 'Capsules HD', detail: 'Modules vidéo explicatifs CIA' },
              { code: 'DIRECT', label: 'Onglet dédié', detail: 'Accès depuis E-CIA & Navigation' },
            ],
          },
        },
      },

      {
        id: 'ci-mindmaps',
        stepTitle: 'Mind Maps interactives par Section (A · B · C · D)',
        eyebrow: 'FEATURE 06 · CARTOGRAPHIE MENTALE GIAS 2025',
        title: 'Visualiser chaque domaine, ses pièges IIA et sauter aux fiches clés',
        badgeCode: '07',
        categoryLabel: 'Mind Maps A–D',
        summary:
          'Les 4 Mind Maps interactives (CiaMindMapView) structurent l’ensemble des normes GIAS 2025 par section pondérée et relient chaque nœud conceptuel à sa fiche de cours et à son quiz ciblé.',
        caracteristiques: [
          'Couverture intégrale des 4 domaines de la Partie 1 : Section A (35 %), Section B (20 %), Section C (30 %) et Section D (15 %).',
          'Nœuds cliquables exposant les distinctions normatives essentielles (Trois Lignes, Charte, QAIP, Risques & Fraude) et les pièges d’examen.',
          'Boutons d’action directe sur chaque nœud pour ouvrir immédiatement la fiche de cours associée ou lancer un quiz sur la section.',
        ],
        avantages: [
          'Mémorisation spatiale globale d’une section complète en moins de 3 minutes avant une série de QCM.',
          'Élimine les confusions entre rôles du Conseil, de la Direction Générale et de l’Audit Interne.',
        ],
        guides: [
          {
            dotColor: '#a855f7',
            labelColorClass: 'text-violet-400',
            title: 'Navigation Mind Map ↔ Fiche Cours ↔ Quiz Section',
            description:
              'Dépliez n’importe quelle branche dans CiaMindMapView et cliquez sur « Voir la fiche » ou « Quiz sur la section ».',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · MIND MAPS SECTIONS A À D',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · CARTES MENTALES GIAS 2025',
            headline: '4 Mind Maps interactives reliées aux fiches & aux quiz',
            centerLabel: '4 MAPS',
            centerSub: 'Sections A · B · C · D',
            iconType: 'git-branch',
            satelliteIcons: ['network', 'compass'],
            accentTone: 'violet',
            ringItems: [
              { code: 'A · 35%', label: 'Fondements', detail: 'Mandat, Trois Lignes & GIAS 2025' },
              { code: 'B · 20%', label: 'Indépendance', detail: 'Objectivité, conflits & sauvegardes' },
              { code: 'C+D 45%', label: 'Compétence & GRC', detail: 'QAIP, diligence, risques & fraude' },
            ],
          },
        },
      },

      {
        id: 'ci-diagnostic-30q',
        stepTitle: 'Diagnostic initial rapide (30 Questions pondérées)',
        eyebrow: 'FEATURE 07 · BILAN DE NIVEAU INITIAL A–D',
        title: 'Mesurer votre niveau de départ en 30 questions calibrées IIA',
        badgeCode: '08',
        categoryLabel: 'Diagnostic 30 Q',
        summary:
          'Avant d’attaquer des centaines de pages, le Diagnostic rapide de 30 questions pondérées évalue objectivement votre maîtrise sur les Sections A, B, C et D et fixe votre ligne de base.',
        caracteristiques: [
          'Batterie dédiée de 30 questions représentatives des 4 sections officielles de l’examen CIA Partie 1.',
          'Chronomètre de session et barre de progression question par question avec correction détaillée.',
          'Enregistrement automatique du bilan dans l’historique (diagnosticLogs) pour comparer vos progrès dans le temps.',
        ],
        avantages: [
          'Identifie dès la première heure vos domaines déjà acquis et ceux où concentrer vos efforts en priorité.',
          'Génère immédiatement un premier score de référence ReadySCORE sans attendre un examen complet de 125 questions.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Premier réflexe recommandé à l’ouverture',
            description:
              'Lancez un Diagnostic 30 Q dès votre arrivée puis comparez votre progression après une semaine de révision.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · DIAGNOSTIC RAPIDE 30 QUESTIONS',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · DIAGNOSTIC INITIAL 30 Q',
            headline: 'Audit initial de votre préparation sur les 4 sections A, B, C & D',
            centerLabel: '30 Q',
            centerSub: 'Bilan initial A–D',
            iconType: 'radar',
            satelliteIcons: ['gauge', 'clipboard-list'],
            accentTone: 'sky',
            ringItems: [
              { code: 'CALIB', label: '30 Questions', detail: 'Échantillon pondéré A, B, C & D' },
              { code: 'PROFIL', label: 'Forces/Faiblesses', detail: 'Score instantané par domaine' },
              { code: 'HISTO', label: 'Journalisé', detail: 'Comparaison de vos diagnostics' },
            ],
          },
          matrix: {
            title: 'Restitution par section issue du Diagnostic 30 Q',
            subtitle: 'Ventilation des priorités de révision générée dès la fin du test',
            columns: ['Poids IIA', 'Score type', 'Action'],
            rows: [
              {
                label: 'Section A · Fondements',
                cells: [
                  { text: '35 %', tone: 'info' },
                  { text: '72 %', tone: 'good' },
                  { text: 'Consolider', tone: 'good' },
                ],
                total: 'Priorité #2',
              },
              {
                label: 'Section B · Indépendance',
                cells: [
                  { text: '20 %', tone: 'info' },
                  { text: '54 %', tone: 'warn' },
                  { text: 'Smart Quiz', tone: 'warn' },
                ],
                total: 'Priorité #1',
              },
              {
                label: 'Section C · Compétence',
                cells: [
                  { text: '30 %', tone: 'info' },
                  { text: '68 %', tone: 'info' },
                  { text: 'Flashcards', tone: 'info' },
                ],
                total: 'Priorité #3',
              },
              {
                label: 'Section D · GRC & Fraude',
                cells: [
                  { text: '15 %', tone: 'info' },
                  { text: '48 %', tone: 'critical' },
                  { text: 'Rejeu Vault', tone: 'critical' },
                ],
                total: 'Urgent',
              },
            ],
          },
        },
      },

      {
        id: 'ci-smart-quiz',
        stepTitle: 'Smart Quiz Builder (Ciblage des faiblesses)',
        eyebrow: 'FEATURE 08 · GÉNÉRATEUR DE QUIZ ADAPTATIF',
        title: 'Composer des séries ciblées sur vos sections fragiles & erreurs actives',
        badgeCode: '09',
        categoryLabel: 'Smart Quiz Builder',
        summary:
          'Le Smart Quiz Builder génère à la volée des batteries de questions sur mesure (10, 20, 30 ou 50 questions) en ciblant automatiquement vos sections en dessous de 75 % ou le chapitre de votre choix.',
        caracteristiques: [
          'Choix du volume de questions (10 Q express jusqu’à 50 Q intensif) et sélection libre de la section (Toutes, A, B, C ou D).',
          'Mode intelligent « Faiblesses prioritaires » qui pioche en priorité dans vos domaines sous 75 % et vos erreurs récentes.',
          'Banque dédiée de 150+ questions commentées avec affichage instantané des justifications et accès direct au Tuteur IA.',
        ],
        avantages: [
          'Élimine les révisions redondantes sur ce que vous savez déjà pour investir 100 % du temps sur les points rentables.',
          'Idéal pour des sessions ciblées de 10 à 15 minutes entre deux réunions.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Raccourci « Smart Quiz (faiblesses) » dans Outils',
            description:
              'Lancez une batterie ciblée depuis Outils → Features CIA → Smart Quiz ou depuis les Mind Maps.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · SMART QUIZ BUILDER ADAPTATIF',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · SMART QUIZ BUILDER',
            headline: 'Paramétrage instantané par section, volume et faiblesses < 75 %',
            centerLabel: 'SMART',
            centerSub: 'Quiz sur mesure',
            iconType: 'sliders',
            satelliteIcons: ['radar', 'check-circle'],
            accentTone: 'pink',
            ringItems: [
              { code: 'CIBLE', label: 'Faiblesses < 75%', detail: 'Sélection auto des lacunes' },
              { code: '10–50 Q', label: 'Format libre', detail: 'Séries express ou approfondies' },
              { code: 'A–D', label: 'Filtre Section', detail: 'Focus sur un domaine précis' },
            ],
          },
          workflow: {
            title: 'Paramétrage et exécution du Smart Quiz Builder',
            subtitle: 'Disponible dans Features CIA → Diagnostic & Smart Quiz',
            commandExample: 'Smart Quiz → Mode « Faiblesses » → Section cible → Lancer la série',
            steps: [
              { step: '01', title: 'Choix du ciblage', detail: 'Mode Faiblesses automatiques (< 75 %) ou Section A/B/C/D' },
              { step: '02', title: 'Calibrage du volume', detail: '10, 20, 30 ou 50 questions selon le temps disponible' },
              { step: '03', title: 'Entraînement commenté', detail: 'Réponses en direct, Tuteur IA et enregistrement des erreurs' },
              { step: '04', title: 'Recalcul ReadySCORE', detail: 'Mise à jour immédiate de votre indice de préparation CIA' },
            ],
          },
        },
      },

      {
        id: 'ci-readyscore',
        stepTitle: 'Indice prédictif ReadySCORE CIA (250–750 pts)',
        eyebrow: 'FEATURE 09 · SCORE PRÉDICTIF OFFICIEL SUR 750 PTS',
        title: 'Mesurer en temps réel votre probabilité de réussite au seuil 600 / 750',
        badgeCode: '10',
        categoryLabel: 'ReadySCORE /750',
        summary:
          'Inspiré des meilleurs simulateurs internationaux, l’indice ReadySCORE CIA consolide l’ensemble de vos réponses sur l’échelle officielle IIA de 250 à 750 points avec un seuil de validation clair à 600 points.',
        caracteristiques: [
          'Calcul pondéré fidèle au barème de l’examen CIA Partie 1 : Section A (35 %), Section B (20 %), Section C (30 %), Section D (15 %).',
          'Agrégation en direct de vos résultats issus des QCM de cours, du Diagnostic 30 Q, des Smart Quiz et des Examens Blancs.',
          'Statut lisible (« En progression », « Proche du seuil », « Prêt pour l’examen ≥ 600 ») affiché en direct dans le menu Outils et le Dashboard CIA.',
        ],
        avantages: [
          'Remplace les pourcentages bruts trompeurs par une projection fidèle à l’échelle officielle Pearson VUE / IIA.',
          'Indique précisément quand vous êtes prêt à réserver votre date de passage officiel.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Visez ≥ 600 / 750 de façon stable sur 3 sessions',
            description:
              'Consultez la ventilation par section dans le Dashboard CIA pour vérifier qu’aucun domaine n’est sous les 60 %.',
          },
        ],
        visualType: 'donut-breakdown',
        visualHeaderLabel: 'FICHE DÉDIÉE · INDICE PRÉDICTIF READYSCORE /750',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · MOTEUR READYSCORE CIA',
            headline: 'Échelle officielle 250 à 750 points pondérée selon l’IIA',
            centerLabel: '750 pts',
            centerSub: 'Seuil ≥ 600 CIA',
            iconType: 'gauge',
            satelliteIcons: ['pie-chart', 'award'],
            accentTone: 'emerald',
            ringItems: [
              { code: '250–750', label: 'Échelle IIA', detail: 'Projection calibrée sur le barème' },
              { code: '≥ 600', label: 'Seuil Succès', detail: 'Statut « Prêt pour l’examen »' },
              { code: 'LIVE', label: 'Temps réel', detail: 'Recalculé après chaque réponse' },
            ],
          },
          donut: {
            title: 'Pondération officielle appliquée au ReadySCORE CIA',
            subtitle: 'Poids des 4 domaines de la Partie 1 dans le calcul du score /750',
            centerValue: '600+',
            centerCaption: 'Seuil CIA',
            rightSummary: 'Pondération officielle IIA',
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
        id: 'ci-ai-tutor',
        stepTitle: 'Tuteur IA « Explique-moi cette question » (façon Newt™)',
        eyebrow: 'FEATURE 10 · COACHING IA CONTEXTUEL INTÉGRÉ',
        title: 'Décryptage pédagogique instantané de chaque question & distracteur',
        badgeCode: '11',
        categoryLabel: 'Tuteur IA Newt™',
        summary:
          'Inspiré de Becker Newt™, le Tuteur IA contextuel (CiaAiTutorPanel) analyse la question exacte que vous travaillez pour expliquer la logique IIA, déconstruire les pièges et justifier chaque option.',
        caracteristiques: [
          'Bouton contextuel « Explique-moi cette question » intégré directement sous les QCM de cours, le Smart Quiz et l’Examen Blanc.',
          'Analyse structurée : principe normatif testé (GIAS 2025), raison précise de la bonne réponse et réfutation de chacun des 3 distracteurs.',
          'Mise en évidence des mots-clés pièges de l’IIA (« TOUJOURS », « PRIORITAIREMENT », « D’ABORD ») et conseil mnémotechnique.',
        ],
        avantages: [
          'Transforme immédiatement chaque hésitation ou erreur en compréhension durable sans quitter l’écran du quiz.',
          'Remplace la recherche fastidieuse dans les manuels par une explication claire en quelques secondes.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Disponible dans Cours QCM, Smart Quiz & Examen Blanc',
            description:
              'Dès qu’une réponse est affichée ou corrigée, dépliez le panneau Tuteur IA pour approfondir la justification normative.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · TUTEUR IA « EXPLIQUE-MOI CETTE QUESTION »',
        visualPayload: {
          orbit: {
            sectionKicker: 'TUTEUR IA CONTEXTUEL · FAÇON NEWT™',
            headline: 'Explication ciblée de l’énoncé, des pièges et de chaque distracteur',
            centerLabel: 'IA NEWT',
            centerSub: 'Coaching Question',
            iconType: 'brain',
            satelliteIcons: ['file-search', 'check-circle'],
            accentTone: 'pink',
            ringItems: [
              { code: 'NORME', label: 'Ancrage GIAS', detail: 'Règle exacte du référentiel IIA' },
              { code: 'PIÈGE', label: 'Mots-clés IIA', detail: 'Décryptage de l’intention du jury' },
              { code: 'A·B·C·D', label: '4 Options', detail: 'Justification + réfutation distracteurs' },
            ],
          },
          workflow: {
            title: 'Démarche pédagogique « Explique-moi cette question »',
            subtitle: 'Panneau contextuel CiaAiTutorPanel activable à la demande',
            commandExample: 'Question QCM / Examen Blanc → Bouton « Explique-moi cette question »',
            steps: [
              { step: '01', title: 'Lecture guidée de l’énoncé', detail: 'Mise en évidence du contexte et du verbe directeur IIA' },
              { step: '02', title: 'Référence normative GIAS', detail: 'Rappel du domaine, principe ou norme applicable' },
              { step: '03', title: 'Validation de la bonne option', detail: 'Démonstration claire de la réponse attendue par l’IIA' },
              { step: '04', title: 'Élimination des distracteurs', detail: 'Explication du défaut logique de chacune des 3 autres options' },
            ],
          },
        },
      },

      {
        id: 'ci-flashcards-sm2',
        stepTitle: 'Flashcards à Répétition Espacée (Algorithme SM-2 / Anki)',
        eyebrow: 'FEATURE 11 · ANCRAGE MÉMORIEL SCIENTIFIQUE',
        title: 'Paquets de Flashcards par section pilotés par l’algorithme SM-2',
        badgeCode: '12',
        categoryLabel: 'Flashcards SM-2',
        summary:
          'Mémorisez durablement définitions, seuils, responsabilités et normes grâce aux paquets de Flashcards interactives (CiaFlashcardsView) utilisant l’algorithme de répétition espacée SM-2 (Anki).',
        caracteristiques: [
          'Paquets thématiques filtrables par section (A, B, C, D) avec compteur en direct des cartes « dues aujourd’hui ».',
          'Interface recto / verso fluide avec auto-évaluation en 4 niveaux SM-2 : À revoir (1), Difficile (2), Bien (3), Facile (4).',
          'Recalcul automatique du facteur de facilité (EF) et du prochain intervalle (1 j, 6 j, puis exponentiel) persisté localement.',
        ],
        avantages: [
          'Ancrage à long terme des points précis (délais QAIP, charte d’audit, typologie des risques) avec un effort quotidien minimal.',
          'Révisions rapides de 5 à 10 minutes par jour pour garder tout le programme actif jusqu’au jour de l’examen.',
        ],
        guides: [
          {
            dotColor: '#a855f7',
            labelColorClass: 'text-violet-400',
            title: 'Compteur de cartes dues visible dans Outils',
            description:
              'Le badge « X dues » dans Outils → Features CIA vous rappelle immédiatement les cartes à réviser ce jour.',
          },
        ],
        visualType: 'motion-orbit',
        visualHeaderLabel: 'FICHE DÉDIÉE · FLASHCARDS SM-2 (ANKI)',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · RÉPÉTITION ESPACÉE SM-2',
            headline: 'Paquets de flashcards par section & planification SM-2 intégrée',
            centerLabel: 'SM-2',
            centerSub: 'Algorithme Anki',
            iconType: 'layers',
            satelliteIcons: ['brain', 'timer'],
            accentTone: 'violet',
            ringItems: [
              { code: 'RECTO', label: 'Rappel Actif', detail: 'Concept clé, norme ou scénario' },
              { code: '4 NIV.', label: 'Auto-notation', detail: 'À revoir · Difficile · Bien · Facile' },
              { code: 'EF × I', label: 'Intervalle Auto', detail: 'Reprogrammation anti-courbe d’oubli' },
            ],
          },
        },
      },

      {
        id: 'ci-error-vault',
        stepTitle: 'Carnet d’Erreurs & Rejeu automatique (Purge 2/2)',
        eyebrow: 'FEATURE 12 · WRONG ANSWER VAULT',
        title: 'Capturer chaque erreur et la rejouer jusqu’à 2 succès consécutifs',
        badgeCode: '13',
        categoryLabel: 'Carnet d’erreurs',
        summary:
          'Le Carnet d’erreurs (Wrong Answer Vault) enregistre automatiquement toute question ratée (cours, quiz ou examen blanc) et impose de la réussir 2 fois de suite (2/2) en mode rejeu avant de la considérer acquise.',
        caracteristiques: [
          'Capture silencieuse et automatique des mauvaises réponses avec stockage de votre choix initial, de la bonne option et du motif.',
          'Mode Rejeu automatique ciblé permettant de repasser uniquement les questions actives non encore maîtrisées.',
          'Règle de purge stricte 2/2 : 2 validations réussies d’affilée transfèrent la question dans l’onglet « Maîtrisées » (tout échec remet à 0/2).',
        ],
        avantages: [
          'Garantit qu’aucune faiblesse découverte durant votre préparation ne reste sans correction validée.',
          'Évite l’illusion de compétence due à la chance sur une seule bonne réponse isolée.',
        ],
        guides: [
          {
            dotColor: '#f59e0b',
            labelColorClass: 'text-amber-400',
            title: 'Règle d’or : 0 erreur active avant l’examen',
            description:
              'Vidéz votre compteur d’erreurs actives au fil de l’eau grâce à des micro-sessions de rejeu de 10 questions.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · CARNET D’ERREURS (PURGE 2/2)',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · WRONG ANSWER VAULT',
            headline: 'Collecte automatique des erreurs & validation stricte par double succès',
            centerLabel: '2 / 2',
            centerSub: 'Purge Carnet',
            iconType: 'alert-triangle',
            satelliteIcons: ['list-checks', 'check-circle'],
            accentTone: 'amber',
            ringItems: [
              { code: 'CAPTURE', label: 'Collecte Auto', detail: 'Chaque QCM / Examen raté ajouté' },
              { code: 'REJEU', label: 'Session Ciblée', detail: 'Batterie exclusive sur erreurs actives' },
              { code: '2 / 2', label: 'Purge Stricte', detail: '2 succès d’affilée requis pour purger' },
            ],
          },
          workflow: {
            title: 'Cycle de résolution définitive dans le Carnet d’erreurs',
            subtitle: 'Capture continue depuis Cours, Smart Quiz, Diagnostic et Examen Blanc',
            commandExample: 'Erreur QCM → Ajout Vault (0/2) → Rejeu 1 (1/2) → Rejeu 2 (2/2 Maîtrisée)',
            steps: [
              { step: '01', title: 'Capture automatique', detail: 'Toute mauvaise réponse rejoint la file active du Carnet' },
              { step: '02', title: 'Analyse & Tuteur IA', detail: 'Relecture du justificatif pour comprendre l’erreur' },
              { step: '03', title: 'Validation 1/2 puis 2/2', detail: 'Deux réussites consécutives purgent la fiche vers « Maîtrisées »' },
              { step: '04', title: 'Zéro Angle Mort', detail: 'Rejeu à la demande jusqu’à vider la file active avant le jour J' },
            ],
          },
        },
      },

      {
        id: 'ci-study-planner',
        stepTitle: 'Study Planner dynamique & Compte à rebours (J-XX)',
        eyebrow: 'FEATURE 13 · PLANIFICATEUR D’EXAMEN DYNAMIQUE',
        title: 'Calibrer vos quotas quotidiens jusqu’à votre date Pearson VUE (J-XX)',
        badgeCode: '14',
        categoryLabel: 'Study Planner J-XX',
        summary:
          'Renseignez votre date d’examen cible et votre volume hebdomadaire : le Study Planner calcule votre compte à rebours J-XX, mesure votre avance ou retard et ajuste votre objectif quotidien de fiches et de QCM.',
        caracteristiques: [
          'Configuration de la date officielle d’examen CIA et des heures disponibles par semaine.',
          'Calcul dynamique des jours restants (J-XX), du pourcentage de progression cours et du quota quotidien restant pour finir à temps.',
          'Indicateur d’avance / retard mis à jour automatiquement au fil des fiches lues et des QCM validés.',
        ],
        avantages: [
          'Transforme un programme dense de 3 000 questions en objectifs journaliers réalistes et mesurables.',
          'Évite le bachotage de dernière minute grâce au lissage continu de la charge de travail.',
        ],
        guides: [
          {
            dotColor: '#10b981',
            labelColorClass: 'text-emerald-400',
            title: 'Badge J-XX permanent dans Outils & Features CIA',
            description:
              'Gardez en permanence un œil sur votre compte à rebours depuis le menu Outils et le bandeau supérieur Features CIA.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · STUDY PLANNER DYNAMIQUE (J-XX)',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · STUDY PLANNER J-XX',
            headline: 'Objectifs journaliers recalculés selon votre date d’examen cible',
            centerLabel: 'J-XX',
            centerSub: 'Planning Adaptatif',
            iconType: 'compass',
            satelliteIcons: ['timer', 'bar-chart'],
            accentTone: 'emerald',
            ringItems: [
              { code: 'DATE', label: 'Échéance Cible', detail: 'Compte à rebours J-XX temps réel' },
              { code: 'QUOTA', label: 'Rythme / Jour', detail: 'Fiches & QCM restants par jour' },
              { code: 'AVANCE', label: 'Statut Cadence', detail: 'Alerte immédiate en cas de retard' },
            ],
          },
          matrix: {
            title: 'Exemple de pilotage généré par le Study Planner',
            subtitle: 'Recalcul dynamique à chaque fiche terminée ou QCM validé',
            columns: ['Cible fixée', 'Réalisé', 'Rythme ajusté'],
            rows: [
              {
                label: 'Fiches de cours FR',
                cells: [
                  { text: '105 fiches', tone: 'info' },
                  { text: '68 fiches', tone: 'good' },
                  { text: '2 fiches / j', tone: 'good' },
                ],
                total: '65 %',
              },
              {
                label: 'Volume QCM & Quiz',
                cells: [
                  { text: '1 200 Q', tone: 'info' },
                  { text: '740 Q', tone: 'info' },
                  { text: '25 Q / j', tone: 'info' },
                ],
                total: 'En cadence',
              },
              {
                label: 'ReadySCORE cible',
                cells: [
                  { text: '≥ 600 / 750', tone: 'info' },
                  { text: '585 pts', tone: 'warn' },
                  { text: '+15 pts requis', tone: 'warn' },
                ],
                total: 'J-18',
              },
            ],
          },
        },
      },

      {
        id: 'ci-examen-blanc',
        stepTitle: 'Examen Blanc 125 Q · 2 h 30 (Flag & Strikeout)',
        eyebrow: 'FEATURE 14 · SIMULATEUR OFFICIEL PEARSON VUE',
        title: 'S’entraîner sur 125 questions en 2 h 30 avec marquage Flag & rature Strikeout',
        badgeCode: '15',
        categoryLabel: 'Examen Blanc 125 Q',
        summary:
          'Reproduisez fidèlement l’épreuve officielle du centre Pearson VUE : 125 questions pondérées, chronomètre de 2 h 30 (72 s/question), drapeau Flag de relecture, rature Strikeout des distracteurs et sauvegarde brouillon.',
        caracteristiques: [
          'Épreuve complète chronométrée de 2 h 30 (cadence cible 72 s/question) avec pause/reprise et brouillon automatique.',
          'Marquage Flag sur toute question nécessitant une seconde lecture sans casser votre rythme.',
          'Outil Strikeout permettant de barrer visuellement les options A/B/C/D déjà éliminées par déduction.',
          'Choix du mode de résultat « Plus tard » (réel examen) ou « Immédiat » (entraînement), avec bilan par section A–D.',
        ],
        avantages: [
          'Développe votre endurance cognitive sur 125 questions et supprime le stress du chronomètre le jour J.',
          'La combinaison Flag + Strikeout reproduit exactement les réflexes de l’interface Pearson VUE.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Règle des 72 secondes par question',
            description:
              'Ne bloquez jamais plus de 90 secondes : éliminez deux options au Strikeout, cochez un Flag et avancez.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · EXAMEN BLANC 125 Q (FLAG & STRIKEOUT)',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · SIMULATEUR PEARSON VUE',
            headline: '125 questions, chrono 2 h 30, drapeau Flag & rature Strikeout',
            centerLabel: '125 Q',
            centerSub: '2 h 30 · Pearson',
            iconType: 'timer',
            satelliteIcons: ['clipboard-list', 'sliders'],
            accentTone: 'sky',
            ringItems: [
              { code: '2H30', label: 'Chrono Officiel', detail: '72 s / question · Pause & Brouillon' },
              { code: 'FLAG', label: 'Marquage Flag', detail: 'Repérer les questions à revoir' },
              { code: 'STRK', label: 'Strikeout A–D', detail: 'Barrer les options éliminées' },
            ],
          },
          matrix: {
            title: 'Paramètres officiels reproduits dans le Simulateur 125 Q',
            subtitle: 'Conformité structurelle avec l’épreuve IIA Partie 1',
            columns: ['Paramètre', 'Outil intégré', 'Rôle jour J'],
            rows: [
              {
                label: 'Volume & Durée',
                cells: [
                  { text: '125 Q · 150 min', tone: 'info' },
                  { text: 'Chrono 72 s/Q', tone: 'good' },
                  { text: 'Maîtrise rythme', tone: 'good' },
                ],
                total: 'Officiel',
              },
              {
                label: 'Élimination options',
                cells: [
                  { text: 'Options A–D', tone: 'info' },
                  { text: 'Rature Strikeout', tone: 'good' },
                  { text: 'Focus sur 2 choix', tone: 'good' },
                ],
                total: 'Pearson',
              },
              {
                label: 'Questions douteuses',
                cells: [
                  { text: 'Relecture fin', tone: 'info' },
                  { text: 'Drapeau Flag', tone: 'warn' },
                  { text: 'Zéro blocage', tone: 'good' },
                ],
                total: 'Pearson',
              },
            ],
          },
        },
      },

      {
        id: 'ci-pre-submission',
        stepTitle: 'Écran de révision finale pré-soumission (Examen Blanc)',
        eyebrow: 'FEATURE 15 · CONTRÔLE FINAL AVANT REMISE DE COPIE',
        title: 'Grille interactive de vérification (Toutes · Non répondues · Flag)',
        badgeCode: '16',
        categoryLabel: 'Pré-soumission',
        summary:
          'Avant de soumettre définitivement votre copie d’Examen Blanc, l’écran CiaPreSubmissionReviewModal affiche l’état complet des 125 questions pour vérifier en un coup d’œil vos omissions et vos drapeaux Flag.',
        caracteristiques: [
          'Grille récapitulative interactive des 125 numéros avec code couleur immédiat (Répondue, Non répondue, Marquée Flag).',
          'Filtres instantanés : « Toutes », « Non répondues uniquement » et « Marquées Flag uniquement ».',
          'Clic direct sur n’importe quel numéro de la grille pour revenir à la question exacte avant confirmation finale.',
        ],
        avantages: [
          'Empêche de laisser une question sans réponse par erreur (aucun point négatif à l’examen CIA).',
          'Reproduit fidèlement le Review Screen final du logiciel d’examen officiel Pearson VUE.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Gardez 10 minutes finales pour l’écran pré-soumission',
            description:
              'Filtrez d’abord « Non répondues », puis traitez sereinement vos questions « Marquées Flag ».',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · ÉCRAN DE RÉVISION PRÉ-SOUMISSION',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · REVIEW SCREEN PRÉ-SOUMISSION',
            headline: 'Vérification complète des 125 questions avant validation finale',
            centerLabel: 'REVIEW',
            centerSub: 'Pré-soumission',
            iconType: 'list-checks',
            satelliteIcons: ['check-circle', 'alert-triangle'],
            accentTone: 'pink',
            ringItems: [
              { code: 'GRILLE', label: '125 Numéros', detail: 'Vue panoramique de toute la copie' },
              { code: 'FILTRE', label: 'Vides & Flag', detail: 'Isolation immédiate des oublis' },
              { code: 'SAUT', label: 'Retour 1 clic', detail: 'Accès direct à la question cible' },
            ],
          },
          workflow: {
            title: 'Protocole de contrôle avant soumission définitive',
            subtitle: 'Intégré à CiaPreSubmissionReviewModal dans ExamenBlancCiaView',
            commandExample: 'Fin Examen Blanc → Écran Révision Pré-soumission → Confirmer la copie',
            steps: [
              { step: '01', title: 'Bilan instantané des compteurs', detail: 'Affichage du total répondues, vides et marquées Flag' },
              { step: '02', title: 'Filtre « Non répondues »', detail: 'Correction rapide de toute question laissée blanche' },
              { step: '03', title: 'Filtre « Marquées Flag »', detail: 'Relecture ciblée des questions mises en attente' },
              { step: '04', title: 'Soumission & Corrigé A–D', detail: 'Calcul du score final, ajout au Dashboard et au Vault' },
            ],
          },
        },
      },

      {
        id: 'ci-dashboard-cia',
        stepTitle: 'Dashboard CIA & Statistiques descriptives (Recharts & D3)',
        eyebrow: 'FEATURE 16 · PILOTAGE ANALYTIQUE DE LA RÉVISION',
        title: 'Suivre temps, cadence, taux de réussite & statistiques descriptives détaillées',
        badgeCode: '17',
        categoryLabel: 'Dashboard CIA',
        summary:
          'Le Dashboard CIA centralise automatiquement vos sessions Cours, QCM, Examens Blancs et Chronomètre à travers des graphiques Recharts & D3.js, une modale de Statistiques descriptives et des widgets personnalisables.',
        caracteristiques: [
          'Vues multiples : Vue globale, Journal des sessions, Activité, Partie, Chapitre et gestion Toolbox intégrée.',
          'Visualisations graphiques Recharts et D3.js (cadence chronométrique, répartition par statut, performance par chapitre).',
          'Modale dédiée « Statistiques descriptives » (moyenne, médiane, min/max, dispersion de vos durées et scores).',
          'Configuration des widgets visibles (DashboardCiaSettingsModal) pour épurer l’affichage selon vos priorités.',
        ],
        avantages: [
          'Objectivité totale sur votre volume réel de travail et l’évolution de votre vitesse moyenne par question.',
          'Exports et filtres croisés par activité (Cours, QCM, Examen Blanc, Chrono) et statut.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Widgets & Statistiques descriptives configurables',
            description:
              'Cliquez sur « Statistiques descriptives » ou l’icône Paramètres en haut du Dashboard CIA pour ajuster vos graphiques.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · DASHBOARD CIA & STATS DESCRIPTIVES',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · DASHBOARD ANALYTIQUE D3 & RECHARTS',
            headline: 'Courbes, cadence D3, statistiques descriptives & widgets personnalisables',
            centerLabel: 'D3 + KPI',
            centerSub: 'Dashboard CIA',
            iconType: 'bar-chart',
            satelliteIcons: ['pie-chart', 'calculator'],
            accentTone: 'pink',
            ringItems: [
              { code: 'RECHARTS', label: 'Vues Croisées', detail: 'Activité, Partie, Chapitre & Sessions' },
              { code: 'D3.JS', label: 'Cadence Temps', detail: 'Analyse des durées & vitesses QCM' },
              { code: 'STATS', label: 'Descriptives', detail: 'Moyenne, médiane, écarts & widgets' },
            ],
          },
          deliverable: {
            title: 'Tableau de bord E-CIA Exam · Suivi complet des révisions',
            subtitle: 'Toutes vos métriques Cours, QCM, Chrono & Examen Blanc centralisées',
            caption:
              'Visualisation unifiée des performances, temps passés, ReadySCORE et statistiques descriptives.',
            formats: ['Recharts', 'D3.js Cadence', 'Stats Descriptives'],
            commandUsed: 'Navigation → Dashboard CIA',
          },
        },
      },

      {
        id: 'ci-toolbox-chrono',
        stepTitle: 'Toolbox CIA & Chronomètre de révision (Menu Outils)',
        eyebrow: 'FEATURE 17 · COLLECTE DE DONNÉES & CHRONO LIVE',
        title: 'Piloter l’enregistrement des sessions et chronométrer chaque étude',
        badgeCode: '18',
        categoryLabel: 'Toolbox & Chrono',
        summary:
          'Logée dans le menu coulissant Outils, la Toolbox CIA regroupe les interrupteurs de collecte vers le Dashboard (Cours, QCM, Examen Blanc, Chrono) ainsi qu’un chronomètre de révision en direct.',
        caracteristiques: [
          '4 switchs dédiés de collecte Dashboard : Session Cours, Session QCM, Examen Blanc et Chronomètre.',
          'Chronomètre de révision intégré directement dans Outils → Toolbox CIA : Démarrer, Pause, Reprendre, Réinitialiser et bouton « Log » pour enregistrer la session.',
          'Accès rapide aux modes résultat (Immédiat / Plus tard) pour QCM et Examen Blanc ainsi qu’aux réglages E-learning CIA.',
        ],
        avantages: [
          'Vous contrôlez à la seconde près quelles sessions alimentent vos statistiques Dashboard.',
          'Permet de mesurer même vos révisions hors-ligne ou lectures papier grâce au bouton « Log » du chronomètre.',
        ],
        guides: [
          {
            dotColor: '#38bdf8',
            labelColorClass: 'text-sky-400',
            title: 'Disponible sur toutes les pages via le bouton « Outils »',
            description:
              'Ouvrez Outils → Toolbox CIA à tout moment pour lancer ou consigner votre chronomètre de révision.',
          },
        ],
        visualType: 'workflow-steps',
        visualHeaderLabel: 'FICHE DÉDIÉE · TOOLBOX CIA & CHRONOMÈTRE LIVE',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · TOOLBOX CIA & CHRONOMÈTRE',
            headline: 'Switchs d’enregistrement des sessions & chronomètre intégré au menu Outils',
            centerLabel: 'CHRONO',
            centerSub: 'Toolbox CIA',
            iconType: 'timer',
            satelliteIcons: ['sliders', 'bar-chart'],
            accentTone: 'sky',
            ringItems: [
              { code: 'COLLECTE', label: '4 Switchs', detail: 'Cours, QCM, Examen Blanc & Chrono' },
              { code: 'LIVE', label: 'Chrono Outils', detail: 'Play, Pause, Reset & Log Dashboard' },
              { code: 'MODES', label: 'Corrections', detail: 'Réglage Immédiat ou Plus tard' },
            ],
          },
          workflow: {
            title: 'Utilisation du Chronomètre & des Switchs Toolbox CIA',
            subtitle: 'Intégré au menu déroulant Outils sur l’ensemble de l’application',
            commandExample: 'Bouton Outils → Toolbox CIA → Démarrer Chrono → Log vers Dashboard',
            steps: [
              { step: '01', title: 'Choix des flux collectés', detail: 'Activez/désactivez Cours, QCM, Examen Blanc et Chrono' },
              { step: '02', title: 'Lancement du Chronomètre', detail: 'Démarrez ou mettez en pause le chrono depuis le menu Outils' },
              { step: '03', title: 'Enregistrement (Log)', detail: 'Un clic sur « Log » envoie la durée mesurée au Dashboard CIA' },
              { step: '04', title: 'Suivi agrégé', detail: 'La session horodatée apparaît immédiatement dans les graphiques' },
            ],
          },
        },
      },

      {
        id: 'ci-switch-settings',
        stepTitle: 'Paramètres des switchs & Préréglage YouTube épuré',
        eyebrow: 'FEATURE 18 · PERSONNALISATION DES MENUS & ENREGISTREMENT',
        title: 'Configurer l’état initial et la visibilité de chaque switch à l’écran',
        badgeCode: '19',
        categoryLabel: 'Paramètres Switchs',
        summary:
          'La fenêtre Paramètres des switchs (SwitchSettingsModal) vous laisse définir quelles options s’activent d’office au démarrage et quels interrupteurs restent visibles ou masqués, incluant le préréglage « YouTube épuré ».',
        caracteristiques: [
          'Contrôle fin pour E-learning Audio, Défilement auto, Plein écran auto/manuel, Screen Recorder YouTube, Discussion Live Gemini et Toolbox CIA.',
          'Réglage indépendant pour chaque option : « Activé d’office » au lancement et « Visible à l’écran » dans les en-têtes.',
          'Bouton préréglage rapide « Tout activer d’office & masquer à l’écran (YouTube épuré) » pour filmer des tutoriels sans boutons superflus.',
        ],
        avantages: [
          'Interface ultra-propre prête pour la capture vidéo YouTube ou l’enregistrement de cours en un seul clic.',
          'Adapté aussi bien au candidat concentré qu’au formateur qui diffuse ses sessions.',
        ],
        guides: [
          {
            dotColor: '#a855f7',
            labelColorClass: 'text-violet-400',
            title: 'Préréglage « YouTube épuré » réversible en 1 clic',
            description:
              'Activez le mode épuré pour enregistrer, puis cliquez sur « Réglages par défaut » quand vous souhaitez réafficher les switchs.',
          },
        ],
        visualType: 'matrix-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · PARAMÈTRES DES SWITCHS & YOUTUBE ÉPURÉ',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · SWITCHSETTINGSMODAL',
            headline: 'Personnalisation complète des menus coulissants & mode YouTube épuré',
            centerLabel: 'SWITCH',
            centerSub: 'Menus & YouTube',
            iconType: 'sliders',
            satelliteIcons: ['play-circle', 'shield'],
            accentTone: 'violet',
            ringItems: [
              { code: 'DÉFAUT', label: 'État Initial', detail: 'Options actives dès l’ouverture' },
              { code: 'VISIB.', label: 'Écran Épuré', detail: 'Afficher ou masquer les boutons' },
              { code: 'PRESET', label: 'YouTube Épuré', detail: 'Mode studio en 1 seul clic' },
            ],
          },
          matrix: {
            title: 'Modes rapides disponibles dans Paramètres des switchs',
            subtitle: 'Ouverture directe depuis Outils → Paramètres ou ci-dessous',
            columns: ['État d’office', 'Visibilité UI', 'Usage cible'],
            rows: [
              {
                label: 'YouTube épuré',
                cells: [
                  { text: 'Tout actif', tone: 'good' },
                  { text: 'Switchs masqués', tone: 'info' },
                  { text: 'Capture vidéo', tone: 'good' },
                ],
                total: '1 clic',
              },
              {
                label: 'Mode Standard',
                cells: [
                  { text: 'Personnalisable', tone: 'info' },
                  { text: 'Switchs visibles', tone: 'good' },
                  { text: 'Révision solo', tone: 'good' },
                ],
                total: 'Défaut',
              },
              {
                label: 'Collecte CIA',
                cells: [
                  { text: 'Cours/QCM/Exam', tone: 'good' },
                  { text: 'Toolbox CIA', tone: 'info' },
                  { text: 'Analytics D3', tone: 'good' },
                ],
                total: 'Actif',
              },
            ],
          },
        },
      },

      {
        id: 'ci-mes-notes',
        stepTitle: 'Prise de notes rapide & Cahier « Mes Notes »',
        eyebrow: 'FEATURE 19 · CAHIER PERSONNEL DE RÉVISION CIA',
        title: 'Annoter chaque cours, QCM ou examen & organiser vos fiches par tags',
        badgeCode: '20',
        categoryLabel: 'Mes Notes',
        summary:
          'Capturez vos synthèses personnelles sans quitter votre révision grâce au bouton contextuel « Note » (CiaNoteModal), puis retrouvez et filtrez toutes vos notes dans l’espace dédié « Mes Notes ».',
        caracteristiques: [
          'Bouton « Note » présent sur les fiches de cours, les QCM, l’Examen Blanc et le menu Outils → Toolbox CIA.',
          'Pré-remplissage automatique du contexte (Partie, Section, Chapitre, Titre de la fiche en cours) lors de l’ouverture.',
          'Classement par tags intelligents (Important, À revoir, Astuce, Synthèse) + recherche et filtres dans la page Mes Notes (NotesView).',
        ],
        avantages: [
          'Remplace les carnets papier dispersés par des notes immédiatement rattachées aux fiches officielles.',
          'Permet d’isoler en 1 clic toutes vos notes taguées « À revoir » la veille de l’examen.',
        ],
        guides: [
          {
            dotColor: '#ec4899',
            labelColorClass: 'text-[#ec4899]',
            title: 'Raccourci « + Ajouter » & Compteur dans Outils',
            description:
              'Créez une note depuis n’importe quelle page via Outils → Toolbox CIA → Note ou ouvrez directement Mes Notes.',
          },
        ],
        visualType: 'deliverable-preview',
        visualHeaderLabel: 'FICHE DÉDIÉE · PRISE DE NOTES & MES NOTES',
        visualPayload: {
          orbit: {
            sectionKicker: 'E-CIA EXAM · NOTES CONTEXTUELLES & MES NOTES',
            headline: 'Éditeur contextuel par fiche + bibliothèque filtrable par tags',
            centerLabel: 'NOTES',
            centerSub: 'Tags & Contexte',
            iconType: 'file-text',
            satelliteIcons: ['file-check', 'book-open'],
            accentTone: 'pink',
            ringItems: [
              { code: 'FICHE', label: 'Contexte Auto', detail: 'Partie, Section & Titre rattachés' },
              { code: 'TAGS', label: '4 Étiquettes', detail: 'Important, À revoir, Astuce, Synthèse' },
              { code: 'CAHIER', label: 'Mes Notes', detail: 'Recherche, filtres & édition live' },
            ],
          },
          deliverable: {
            title: 'Bibliothèque « Mes Notes » · Fiches personnelles taguées',
            subtitle: 'Centralisation automatique de vos annotations Cours, QCM & Examens',
            caption:
              'Retrouvez, filtrez par tag et mettez à jour toutes vos fiches personnelles de révision CIA.',
            formats: ['Contexte Auto', 'Tags Couleur', 'Filtre Mes Notes'],
            commandUsed: 'Bouton Note sur fiche ou Navigation → Mes Notes',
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
