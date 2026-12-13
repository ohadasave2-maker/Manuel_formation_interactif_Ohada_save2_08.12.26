import { CiaMockSectionCode } from './examenBlancCiaData';

export interface CiaMindMapLeaf {
  id: string;
  label: string;
  detail: string;
  normRef?: string;
  examTrap?: string;
  entryId?: string;
}

export interface CiaMindMapBranch {
  id: string;
  code: string;
  title: string;
  summary: string;
  groupId?: string;
  leaves: CiaMindMapLeaf[];
}

export interface CiaSectionMindMap {
  section: CiaMockSectionCode;
  weightPercent: number;
  title: string;
  centralIdea: string;
  subtitle: string;
  branches: CiaMindMapBranch[];
}

export const CIA_SECTION_MIND_MAPS: CiaSectionMindMap[] = [
  {
    section: 'Section A',
    weightPercent: 35,
    title: 'Fondements de l’audit interne, Modèle des Trois Lignes & GIAS 2025',
    centralIdea: 'Section A · Fondements & Mandat (35 %)',
    subtitle:
      'Mission de l’audit interne, Normes mondiales GIAS 2025 (15 Principes / 5 Domaines), Modèle des Trois Lignes, Charte & Secteur public.',
    branches: [
      {
        id: 'mm-a-3lines',
        code: 'A1–A2',
        title: 'Modèle des Trois Lignes & 6 Principes IIA',
        summary: 'Passage d’une vision défensive (3 lignes de défense) à la création et protection de valeur.',
        groupId: 'A1',
        leaves: [
          {
            id: 'mm-a-3lines-1',
            label: 'Évolution 2013 → 2020/2025',
            detail: 'Fin du terme « défense » : approche bidirectionnelle entre gouvernance, management et audit interne.',
            normRef: 'Principe 1 · Gouvernance',
            examTrap: 'Le Conseil ne délègue jamais sa responsabilité ultime, seulement les moyens.',
            entryId: 'A1.1',
          },
          {
            id: 'mm-a-3lines-2',
            label: 'Les 6 Principes structurants',
            detail: 'Gouvernance, Rôles de l’organe, Management 1re/2e ligne, 3e ligne indépendante, Collaboration & Création de valeur.',
            normRef: 'Principe 1 à 6',
            examTrap: 'Confondre les rôles 2e ligne (support/surveillance) et 3e ligne (assurance indépendante).',
            entryId: 'A2.1',
          },
        ],
      },
      {
        id: 'mm-a-roles',
        code: 'A3–A6',
        title: 'Architecture des Rôles (Conseil & 3 Lignes)',
        summary: 'Séparation stricte entre décision opérationnelle, contrôle permanent et assurance indépendante.',
        groupId: 'A3',
        leaves: [
          {
            id: 'mm-a-roles-1',
            label: 'Organe de gouvernance (Conseil / Comité d’audit)',
            detail: 'Fixe l’appétence aux risques, approuve le mandat et la charte, nomme et révoque le RAI.',
            normRef: 'Domaine III · Normes 6.1 & 8.1',
            entryId: 'A3.1',
          },
          {
            id: 'mm-a-roles-2',
            label: '1re Ligne : Management opérationnel',
            detail: 'Propriétaire direct des risques et des contrôles quotidiens ; conçoit et exécute les plans d’action.',
            normRef: 'Principe 3',
            entryId: 'A4.1',
          },
          {
            id: 'mm-a-roles-3',
            label: '2e Ligne : Risques, Conformité, Qualité',
            detail: 'Expertise méthodologique, surveillance réglementaire et animation du dispositif de contrôle permanent.',
            normRef: 'Principe 3',
            examTrap: 'La 2e ligne n’est PAS indépendante de la direction générale.',
            entryId: 'A5.1',
          },
          {
            id: 'mm-a-roles-4',
            label: '3e Ligne : Audit interne (Assurance & Conseil)',
            detail: 'Rattachement fonctionnel au Conseil, évaluation objective de la gouvernance, des risques et du contrôle.',
            normRef: 'Domaine I · Objet de l’audit interne',
            entryId: 'A6.1',
          },
        ],
      },
      {
        id: 'mm-a-mandate',
        code: 'A11–A13',
        title: 'Mandat, Charte & Acceptation des risques',
        summary: 'Cadre d’autorité et gestion des désaccords sur le risque résiduel.',
        groupId: 'A11',
        leaves: [
          {
            id: 'mm-a-mandate-1',
            label: 'Charte d’audit interne (Norme 6.2)',
            detail: 'Document formel définissant mandat, accès illimité aux données/personnes/biens et positionnement hiérarchique.',
            normRef: 'Norme 6.1 & 6.2',
            entryId: 'A11.1',
          },
          {
            id: 'mm-a-mandate-2',
            label: 'Risque résiduel inacceptable (Norme 11.5)',
            detail: 'Discussion avec la direction générale d’abord ; escalade au Conseil si le niveau de risque reste excessif.',
            normRef: 'Norme 11.5',
            examTrap: 'L’auditeur interne ne corrige jamais lui-même un contrôle ou n’impose une décision opérationnelle.',
            entryId: 'A12.1',
          },
        ],
      },
      {
        id: 'mm-a-collab',
        code: 'A9–A10',
        title: 'Coordination & Cartographie d’assurance',
        summary: 'Éviter les angles morts et la duplication des revues avec les autres prestataires.',
        groupId: 'A9',
        leaves: [
          {
            id: 'mm-a-collab-1',
            label: 'S’appuyer sur d’autres prestataires (Norme 9.5)',
            detail: 'Évaluer compétence, objectivité et méthodologie avant d’utiliser les travaux d’un tiers ou de la 2e ligne.',
            normRef: 'Norme 9.5',
            entryId: 'A10.1',
          },
          {
            id: 'mm-a-collab-2',
            label: 'Collaboration sans compromis d’indépendance',
            detail: 'Échange d’informations fluide tout en conservant le jugement autonome et la ligne directe au Comité d’audit.',
            normRef: 'Principe 5 · Norme 7.1',
            entryId: 'A9.1',
          },
        ],
      },
    ],
  },
  {
    section: 'Section B',
    weightPercent: 20,
    title: 'Indépendance, Objectivité, Éthique & Compétence professionnelle',
    centralIdea: 'Section B · Éthique & Objectivité (20 %)',
    subtitle:
      'Domaine II (Éthique & Professionnalisme), Domaine III (Rattachement fonctionnel), sauvegarde d’objectivité et développement continu.',
    branches: [
      {
        id: 'mm-b-indep',
        code: 'B1',
        title: 'Indépendance organisationnelle (Norme 7.1)',
        summary: 'Positionnement libre de toute ingérence dans le périmètre, les travaux et la communication.',
        groupId: 'A8',
        leaves: [
          {
            id: 'mm-b-indep-1',
            label: 'Double rattachement du RAI',
            detail: 'Fonctionnel au Conseil (plan, budget, évaluation, nomination) et administratif au DG (logistique/RH courante).',
            normRef: 'Norme 7.1',
            examTrap: 'Si le DG approuve seul le plan d’audit ou coupe le budget, l’indépendance est compromise.',
            entryId: 'A8.1',
          },
          {
            id: 'mm-b-indep-2',
            label: 'Limitations de périmètre (Scope limitation)',
            detail: 'Toute restriction d’accès ou d’éligibilité est signalée au Conseil avec ses conséquences potentielles.',
            normRef: 'Norme 7.1 & 11.3',
          },
        ],
      },
      {
        id: 'mm-b-obj',
        code: 'B2',
        title: 'Objectivité individuelle & Sauvegardes',
        summary: 'État d’esprit impartial : pas de jugement subordonné, aucune prise en charge de gestion.',
        groupId: 'A7',
        leaves: [
          {
            id: 'mm-b-obj-1',
            label: 'Période de carence (Cooling-off : 1 an)',
            detail: 'Un auditeur transféré depuis un service opérationnel ne peut y réaliser d’assurance pendant au moins 12 mois.',
            normRef: 'Norme 2.2',
            examTrap: 'Le conseil ponctuel est autorisé avant 12 mois, jamais la mission d’assurance.',
            entryId: 'A7.1',
          },
          {
            id: 'mm-b-obj-2',
            label: 'Rôles hors audit interne (Norme 7.2)',
            detail: 'Si le RAI supervise exceptionnellement la conformité ou la gestion des risques, une assurance indépendante externe doit couvrir ce domaine.',
            normRef: 'Norme 7.2',
          },
        ],
      },
      {
        id: 'mm-b-ethics',
        code: 'B3',
        title: 'Domaine II · Éthique, Conscience professionnelle & QAIP',
        summary: 'Intégrité, confidentialité, diligence raisonnable et programme d’amélioration qualité.',
        leaves: [
          {
            id: 'mm-b-ethics-1',
            label: 'Intégrité & Scepticisme professionnel',
            detail: 'Ne pas accepter de cadeaux altérant le jugement, vérifier de manière critique la fiabilité des preuves.',
            normRef: 'Normes 1.1 & 4.3',
          },
          {
            id: 'mm-b-ethics-2',
            label: 'Évaluation Qualité (QAIP · Normes 8.3 & 8.4)',
            detail: 'Auto-évaluations internes annuelles et évaluation externe indépendante au moins tous les 5 ans.',
            normRef: 'Norme 8.4',
            examTrap: 'Ne jamais dire « conforme aux Normes » sans que le QAIP complet le confirme.',
          },
        ],
      },
    ],
  },
  {
    section: 'Section C',
    weightPercent: 30,
    title: 'Gouvernance, Gestion des risques (ERM) & Contrôle interne (COSO)',
    centralIdea: 'Section C · Gouvernance, ERM & COSO (30 %)',
    subtitle:
      'Principes de gouvernance d’entreprise, culture éthique, cadres COSO Contrôle interne & COSO ERM, RSE/ESG et architecture de contrôle.',
    branches: [
      {
        id: 'mm-c-gov',
        code: 'C1',
        title: 'Gouvernance & Culture organisationnelle',
        summary: 'Rôle de l’audit interne : évaluer et formuler des recommandations d’amélioration.',
        leaves: [
          {
            id: 'mm-c-gov-1',
            label: 'Évaluation de la culture & éthique',
            detail: 'Ton donné par la direction (« Tone at the top »), mécanismes d’alerte (whistleblowing), codes de conduite.',
            normRef: 'Norme 9.1',
          },
          {
            id: 'mm-c-gov-2',
            label: 'Responsabilité sociale & ESG',
            detail: 'Fiabilité du reporting extra-financier et gouvernance des engagements durables.',
            normRef: 'COSO & Gouvernance',
          },
        ],
      },
      {
        id: 'mm-c-erm',
        code: 'C2',
        title: 'Gestion des risques (COSO ERM & ISO 31000)',
        summary: 'Identifier, évaluer (impact × probabilité) et traiter les risques selon l’appétence.',
        groupId: 'A14',
        leaves: [
          {
            id: 'mm-c-erm-1',
            label: 'Les 4 réponses au risque',
            detail: 'Éviter (Avoid), Réduire/Atténuer (Reduce), Partager/Transférer (Share), Accepter (Accept).',
            examTrap: 'L’audit interne aide à identifier et évaluer ; seule la direction choisit la réponse au risque.',
            entryId: 'A14.1',
          },
          {
            id: 'mm-c-erm-2',
            label: 'Risque inhérent vs Risque résiduel',
            detail: 'Risque inhérent (avant contrôles) → Application des contrôles clés → Risque résiduel comparé à la tolérance.',
            normRef: 'Planification par les risques (Norme 9.4)',
          },
        ],
      },
      {
        id: 'mm-c-coso',
        code: 'C3',
        title: 'Contrôle interne — Cadre COSO (5 Composantes / 17 Principes)',
        summary: 'Environnement, Évaluation des risques, Activités de contrôle, Info/Com, Pilotage.',
        leaves: [
          {
            id: 'mm-c-coso-1',
            label: 'Typologie des contrôles',
            detail: 'Préventifs (bloquer l’erreur avant), Détectifs (repérer après), Correctifs (réparer), Directifs (guides).',
            examTrap: 'La séparation des tâches (autorisation, garde, comptabilisation) est un contrôle préventif fondamental.',
          },
          {
            id: 'mm-c-coso-2',
            label: 'Limites inhérentes du contrôle interne',
            detail: 'Collusion, contournement par le management (« management override »), erreur humaine, coût/bénéfice.',
            normRef: 'Assurance raisonnable vs absolue',
          },
        ],
      },
    ],
  },
  {
    section: 'Section D',
    weightPercent: 15,
    title: 'Risques de fraude, Triangle de Cressey & Scepticisme professionnel',
    centralIdea: 'Section D · Risques de Fraude (15 %)',
    subtitle:
      'Triangle de la fraude (Pression, Opportunité, Rationalisation), signes précurseurs (Red flags), collusion et protocoles d’investigation.',
    branches: [
      {
        id: 'mm-d-triangle',
        code: 'D1',
        title: 'Triangle de la fraude (Donald Cressey)',
        summary: '3 sommets cumulatifs dont un seul relève directement du contrôle interne : l’Opportunité.',
        groupId: 'D-QCM',
        leaves: [
          {
            id: 'mm-d-tri-1',
            label: 'Incitation / Pression',
            detail: 'Difficultés financières personnelles, objectifs de bonus irréalistes, pression de marché.',
            entryId: 'D-Q01',
          },
          {
            id: 'mm-d-tri-2',
            label: 'Opportunité (Cible n°1 de l’audit)',
            detail: 'Faiblesse des contrôles, cumul de fonctions incompatibles, accès privilégié non surveillé.',
            examTrap: 'Seule l’opportunité est directement maîtrisable par le système de contrôle interne.',
            entryId: 'D-Q02',
          },
          {
            id: 'mm-d-tri-3',
            label: 'Rationalisation',
            detail: 'Auto-justification psychologique (« ce n’est qu’un emprunt temporaire », « l’entreprise me le doit »).',
            entryId: 'D-Q03',
          },
        ],
      },
      {
        id: 'mm-d-flags',
        code: 'D2',
        title: 'Signaux d’alerte (Red Flags) & Types de fraude',
        summary: 'Détournement d’actifs, fraude aux états financiers et corruption.',
        groupId: 'D-QCM',
        leaves: [
          {
            id: 'mm-d-flags-1',
            label: 'Signaux comportementaux & organisationnels',
            detail: 'Refus de prendre des congés, train de vie disproportionné, fournisseurs fictifs, pièces justificatives manquantes.',
            entryId: 'D-Q06',
          },
          {
            id: 'mm-d-flags-2',
            label: 'Erreur involontaire vs Fraude',
            detail: 'Le critère distinctif juridique et normatif est l’INTENTION délibérée de tromper pour obtenir un avantage.',
            examTrap: 'Un audit standard vise à détecter les anomalies significatives, pas à garantir l’absence totale de fraude cachée par collusion.',
            entryId: 'D-Q04',
          },
        ],
      },
      {
        id: 'mm-d-invest',
        code: 'D3',
        title: 'Rôle de l’audit interne & Investigation',
        summary: 'Alerte, préservation des preuves et coordination juridique.',
        groupId: 'D-QCM',
        leaves: [
          {
            id: 'mm-d-invest-1',
            label: 'Connaissances suffisantes (Norme 4.2)',
            detail: 'Savoir repérer les indicateurs de fraude ; pas besoin d’avoir l’expertise d’un enquêteur judiciaire (forensic).',
            normRef: 'Norme 4.2 / Scepticisme',
            entryId: 'D-Q12',
          },
          {
            id: 'mm-d-invest-2',
            label: 'Protocole face à un soupçon de fraude',
            detail: 'Ne jamais confronter le suspect prématurément ; sécuriser les journaux informatiques et alerter le RAI / Juridique.',
            examTrap: 'Préserver la chaîne de traçabilité des preuves (Chain of Custody) avant tout interrogatoire.',
            entryId: 'D-Q18',
          },
        ],
      },
    ],
  },
];
