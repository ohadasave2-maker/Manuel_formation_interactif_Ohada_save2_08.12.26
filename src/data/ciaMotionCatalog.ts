import { CIA_COURSE_MODELISATIONS } from './examenCiaModelisations';

export type CiaThreePreset =
  | 'three-lines-pillars'
  | 'evolution-orbit'
  | 'six-principles-carousel'
  | 'governance-crown'
  | 'shield-controls';

export type CiaPaperPreset =
  | 'svg-trace-flow'
  | 'risk-wave-control'
  | 'orbit-nodes-chain'
  | 'comparison-morph'
  | 'pyramid-cascade';

export type CiaVectorIconKey =
  | 'gouvernance'
  | 'strategie'
  | 'risque'
  | 'controle'
  | 'programme'
  | 'preuves'
  | 'balance'
  | 'norme';

export interface CiaMotionNode {
  label: string;
  sub: string;
  iconKey: CiaVectorIconKey;
}

export interface CiaSlideMotionSpec {
  itemCode: string;
  slideOrder: number;
  groupId: string;
  title: string;
  subtitle: string;
  threePreset: CiaThreePreset;
  paperPreset: CiaPaperPreset;
  threeTitle: string;
  threeNote: string;
  paperTitle: string;
  paperNote: string;
  accentHex: string;
  secondaryHex: string;
  nodes: CiaMotionNode[];
  svgMarkup: string;
  svgCaption: string;
}

const SVG_ICON_OPEN =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="#E0485A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">';
const SVG_ICON_CLOSE = '</svg>';

export const CIA_VECTOR_ICONS: Record<CiaVectorIconKey, string> = {
  gouvernance:
    SVG_ICON_OPEN +
    '<path d="M3 8l9-5 9 5H3z" fill="#FDECEF"/><path d="M5 10v8M12 10v8M19 10v8M3 20h18M4 10h16"/>' +
    SVG_ICON_CLOSE,
  strategie:
    SVG_ICON_OPEN +
    '<circle cx="12" cy="12" r="9" fill="#FDECEF"/><polygon points="15.8 8.2 13.8 13.8 8.2 15.8 10.2 10.2 15.8 8.2" fill="#E0485A"/>' +
    SVG_ICON_CLOSE,
  risque:
    SVG_ICON_OPEN +
    '<path d="M12 3.5L2.8 19.5a1 1 0 0 0 .87 1.5h16.66a1 1 0 0 0 .87-1.5L12 3.5z" fill="#FDECEF"/><path d="M12 9.5v4.5"/><circle cx="12" cy="17" r="0.9" fill="#E0485A" stroke="none"/>' +
    SVG_ICON_CLOSE,
  controle:
    SVG_ICON_OPEN +
    '<path d="M12 2.5L4.5 5.8v5.5c0 4.9 3.2 9.2 7.5 10.5 4.3-1.3 7.5-5.6 7.5-10.5V5.8L12 2.5z" fill="#FDECEF"/><path d="M9 12.2l2.1 2.1 4.2-4.3"/>' +
    SVG_ICON_CLOSE,
  programme:
    SVG_ICON_OPEN +
    '<rect x="4" y="4" width="16" height="17" rx="2.5" fill="#FDECEF"/><path d="M8 2.5h8M7.5 9.5l1.5 1.5 2.5-2.5M13 10h4M7.5 14.5l1.5 1.5 2.5-2.5M13 15h4"/>' +
    SVG_ICON_CLOSE,
  preuves:
    SVG_ICON_OPEN +
    '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8"/><path d="M8 8h5M8 12h3"/><circle cx="15.5" cy="15.5" r="3.8" fill="#FDECEF"/><path d="M18.3 18.3L21 21"/>' +
    SVG_ICON_CLOSE,
  balance:
    SVG_ICON_OPEN +
    '<path d="M12 3v18M5 7h14"/><path d="M5 7l-2.5 6h5L5 7z" fill="#FDECEF"/><path d="M19 7l-2.5 6h5L19 7z" fill="#FDECEF"/><path d="M8 21h8"/>' +
    SVG_ICON_CLOSE,
  norme:
    SVG_ICON_OPEN +
    '<rect x="5" y="3" width="14" height="18" rx="2" fill="#FDECEF"/><path d="M8 8h8M8 12h8M8 16h5"/>' +
    SVG_ICON_CLOSE,
};

interface RawSlideSeed {
  itemCode: string;
  slideOrder: number;
  groupId: string;
  title: string;
  subtitle: string;
  threePreset: CiaThreePreset;
  paperPreset: CiaPaperPreset;
  threeTitle: string;
  threeNote: string;
  paperTitle: string;
  paperNote: string;
  accentHex: string;
  secondaryHex: string;
  nodes: CiaMotionNode[];
}

const RAW_25_SLIDE_SEEDS: RawSlideSeed[] = [
  {
    itemCode: 'A1.1',
    slideOrder: 1,
    groupId: 'A1',
    title: 'Définition du Modèle des Trois Lignes',
    subtitle: 'Slide 01 · Cadre IIA 2020 · Gouvernance, risques et assurance',
    threePreset: 'three-lines-pillars',
    paperPreset: 'svg-trace-flow',
    threeTitle: 'Architecture 3D des Trois Lignes',
    threeNote: 'Trois colonnes architecturales reliées au socle de gouvernance et à la plaque SVG de la fiche.',
    paperTitle: 'Tracé vectoriel des rôles du Modèle',
    paperNote: 'Import vectoriel des emblèmes et tracé progressif des liaisons entre Gouvernance et Lignes.',
    accentHex: '#EC4899',
    secondaryHex: '#38BDF8',
    nodes: [
      { label: 'Gouvernance', sub: 'Supervision & cap', iconKey: 'gouvernance' },
      { label: '1re Ligne', sub: 'Opérations & risques', iconKey: 'controle' },
      { label: '2e Ligne', sub: 'Expertise & suivi', iconKey: 'risque' },
      { label: '3e Ligne', sub: 'Assurance indépendante', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A1.2',
    slideOrder: 2,
    groupId: 'A1',
    title: 'Évolution Historique : 2013 → 2020',
    subtitle: 'Slide 02 · Passage de la défense pure à la création de valeur',
    threePreset: 'evolution-orbit',
    paperPreset: 'comparison-morph',
    threeTitle: 'Double orbite 2013 → 2020',
    threeNote: 'Deux anneaux gyroscopiques illustrant le basculement du modèle défensif vers la création de valeur.',
    paperTitle: 'Transition vectorielle 2013 → 2020',
    paperNote: 'Comparaison animée entre défense cloisonnée (2013) et collaboration orientée valeur (2020).',
    accentHex: '#E0485A',
    secondaryHex: '#F78CA0',
    nodes: [
      { label: '2013 · Défense', sub: 'Cloisonnement défensif', iconKey: 'controle' },
      { label: '2020 · Valeur', sub: 'Alignement stratégique', iconKey: 'strategie' },
      { label: 'Collaboration', sub: 'Flux bidirectionnels', iconKey: 'programme' },
    ],
  },
  {
    itemCode: 'A1.3',
    slideOrder: 3,
    groupId: 'A1',
    title: 'Objectif Central : Valeur & Maîtrise',
    subtitle: 'Slide 03 · Atteindre les objectifs et créer de la valeur durablement',
    threePreset: 'three-lines-pillars',
    paperPreset: 'risk-wave-control',
    threeTitle: 'Piliers de création de valeur',
    threeNote: 'Visualisation 3D des responsabilités qui stabilisent l’organisation face aux risques.',
    paperTitle: 'Ondes de risque et seuils de maîtrise',
    paperNote: 'L’amplitude du risque décroît sous l’effet des responsabilités claires jusqu’à la zone durable.',
    accentHex: '#22C55E',
    secondaryHex: '#F78CA0',
    nodes: [
      { label: 'Objectifs', sub: 'Cap stratégique clair', iconKey: 'strategie' },
      { label: 'Risques', sub: 'Responsabilités nettes', iconKey: 'risque' },
      { label: 'Valeur', sub: 'Création & protection', iconKey: 'balance' },
    ],
  },
  {
    itemCode: 'A1.4',
    slideOrder: 4,
    groupId: 'A1',
    title: 'Portée Pratique & Adaptation Contextuelle',
    subtitle: 'Slide 04 · Taille, secteur réglementé et maturité des risques',
    threePreset: 'evolution-orbit',
    paperPreset: 'svg-trace-flow',
    threeTitle: 'Modèle adaptable en orbite',
    threeNote: 'Satellites illustrant l’ajustement du modèle selon la taille, le secteur et la maturité.',
    paperTitle: 'Parcours d’adaptation du Modèle',
    paperNote: 'Connexion vectorielle des 4 leviers d’adaptation pratique : taille, secteur, risques, maturité.',
    accentHex: '#38BDF8',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Taille', sub: 'PME ou grand groupe', iconKey: 'gouvernance' },
      { label: 'Secteur', sub: 'Réglementé ou libre', iconKey: 'norme' },
      { label: 'Complexité', sub: 'Profil de risques', iconKey: 'risque' },
      { label: 'Maturité', sub: 'Séparation modulable', iconKey: 'programme' },
    ],
  },
  {
    itemCode: 'A1.5',
    slideOrder: 5,
    groupId: 'A1',
    title: 'Lien avec les Normes mondiales IIA 2025',
    subtitle: 'Slide 05 · 5 Domaines · 15 Principes · Entrée en vigueur 2025',
    threePreset: 'evolution-orbit',
    paperPreset: 'comparison-morph',
    threeTitle: 'Constellation Normes IIA 2025',
    threeNote: 'Articulation 3D entre le Modèle des Trois Lignes (2020) et les Normes mondiales (janvier 2025).',
    paperTitle: 'Passerelle Modèle 2020 → Normes 2025',
    paperNote: 'Pont vectoriel reliant le Modèle des Trois Lignes aux Domaines II, III et IV des Normes 2025.',
    accentHex: '#7C5CFF',
    secondaryHex: '#38BDF8',
    nodes: [
      { label: 'Modèle 2020', sub: 'Cadre de gouvernance', iconKey: 'gouvernance' },
      { label: 'Normes 2025', sub: '5 domaines · 15 principes', iconKey: 'norme' },
      { label: 'Domaine III', sub: 'Indépendance & Conseil', iconKey: 'balance' },
    ],
  },
  {
    itemCode: 'A2.1',
    slideOrder: 6,
    groupId: 'A2',
    title: 'Principes 1 à 3 : Gouvernance & Direction',
    subtitle: 'Slide 06 · P1 Gouvernance · P2 Rôle du Conseil · P3 Lignes 1 et 2',
    threePreset: 'six-principles-carousel',
    paperPreset: 'orbit-nodes-chain',
    threeTitle: 'Carrousel 3D des Principes 1 à 3',
    threeNote: 'Rotation 3D autour des trois premiers principes dédiés à la gouvernance et au management.',
    paperTitle: 'Orbite des Principes 1 à 3',
    paperNote: 'Chaîne orbitale animant séquentiellement Principe 1, Principe 2 et Principe 3.',
    accentHex: '#EC4899',
    secondaryHex: '#B8A6FF',
    nodes: [
      { label: 'Principe 1', sub: 'Structures & processus', iconKey: 'gouvernance' },
      { label: 'Principe 2', sub: 'Rôle de l’organe', iconKey: 'strategie' },
      { label: 'Principe 3', sub: '1re & 2e lignes', iconKey: 'controle' },
    ],
  },
  {
    itemCode: 'A2.2',
    slideOrder: 7,
    groupId: 'A2',
    title: 'Principes 4 à 6 : Audit & Création de Valeur',
    subtitle: 'Slide 07 · P4 Audit interne · P5 Indépendance · P6 Création de valeur',
    threePreset: 'six-principles-carousel',
    paperPreset: 'orbit-nodes-chain',
    threeTitle: 'Carrousel 3D des Principes 4 à 6',
    threeNote: 'Mise en relief 3D de la 3e ligne : assurance/conseil, indépendance et valeur finale.',
    paperTitle: 'Orbite des Principes 4 à 6',
    paperNote: 'Faisceau lumineux reliant Principe 4, Principe 5 et Principe 6 sur l’orbite vectorielle.',
    accentHex: '#38BDF8',
    secondaryHex: '#22C55E',
    nodes: [
      { label: 'Principe 4', sub: 'Assurance & conseil', iconKey: 'preuves' },
      { label: 'Principe 5', sub: 'Indépendance 3e ligne', iconKey: 'balance' },
      { label: 'Principe 6', sub: 'Création de valeur', iconKey: 'strategie' },
    ],
  },
  {
    itemCode: 'A2.3',
    slideOrder: 8,
    groupId: 'A2',
    title: 'Principe 1 en Détail : 3 Piliers de Gouvernance',
    subtitle: 'Slide 08 · Redevabilité · Direction · Assurance indépendante',
    threePreset: 'six-principles-carousel',
    paperPreset: 'orbit-nodes-chain',
    threeTitle: 'Socle 3D du Principe 1',
    threeNote: 'Les trois exigences du Principe 1 gravitant autour du prisme central de gouvernance.',
    paperTitle: 'Triade vectorielle du Principe 1',
    paperNote: 'Tracé des trois boucles : redevabilité au public, actions de direction et assurance.',
    accentHex: '#EC4899',
    secondaryHex: '#F78CA0',
    nodes: [
      { label: 'Redevabilité', sub: 'Parties prenantes', iconKey: 'gouvernance' },
      { label: 'Direction', sub: 'Gestion des risques', iconKey: 'programme' },
      { label: 'Assurance', sub: 'Audit indépendant', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A2.4',
    slideOrder: 9,
    groupId: 'A2',
    title: 'Principe 6 : Création et Protection de Valeur',
    subtitle: 'Slide 09 · Alignement, communication et fiabilité de l’information',
    threePreset: 'six-principles-carousel',
    paperPreset: 'orbit-nodes-chain',
    threeTitle: 'Prisme 3D de Création de Valeur',
    threeNote: 'Convergence des trois lignes vers le prisme central de valeur durable.',
    paperTitle: 'Convergence vectorielle du Principe 6',
    paperNote: 'Polygone de coordination illustrant l’alignement des priorités et le partage d’information.',
    accentHex: '#22C55E',
    secondaryHex: '#38BDF8',
    nodes: [
      { label: 'Alignement', sub: 'Priorités prenantes', iconKey: 'strategie' },
      { label: 'Communication', sub: 'Échanges réguliers', iconKey: 'programme' },
      { label: 'Fiabilité', sub: 'Décisions fondées', iconKey: 'preuves' },
      { label: 'Valeur', sub: 'Création & protection', iconKey: 'balance' },
    ],
  },
  {
    itemCode: 'A2.5',
    slideOrder: 10,
    groupId: 'A2',
    title: 'Mémorisation des 6 Principes en 3 Temps',
    subtitle: 'Slide 10 · Astuce d’examen : Fondements → Exécution → Finalité',
    threePreset: 'six-principles-carousel',
    paperPreset: 'orbit-nodes-chain',
    threeTitle: 'Mémo 3D en 3 Temps (P1–P6)',
    threeNote: 'Les 6 stations organisées en 3 temps mnémotechniques autour du noyau central.',
    paperTitle: 'Séquence de mémorisation P1 → P6',
    paperNote: 'Animation cadencée en 3 temps pour ancrer la logique complète des 6 principes.',
    accentHex: '#7C5CFF',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Temps 1 · P1-P2', sub: 'Fondements Conseil', iconKey: 'gouvernance' },
      { label: 'Temps 2 · P3-P5', sub: 'Rôles des 3 Lignes', iconKey: 'controle' },
      { label: 'Temps 3 · P6', sub: 'Finalité : Valeur', iconKey: 'strategie' },
    ],
  },
  {
    itemCode: 'A3.1',
    slideOrder: 11,
    groupId: 'A3',
    title: 'Responsabilité Suprême de l’Organe de Gouvernance',
    subtitle: 'Slide 11 · Redevabilité ultime devant les parties prenantes',
    threePreset: 'governance-crown',
    paperPreset: 'pyramid-cascade',
    threeTitle: 'Couronne 3D de Gouvernance',
    threeNote: 'Temple architectural au sommet du dispositif symbolisant la redevabilité ultime du Conseil.',
    paperTitle: 'Pyramide de redevabilité suprême',
    paperNote: 'Construction vectorielle étage par étage jusqu’à l’organe de gouvernance au sommet.',
    accentHex: '#EC4899',
    secondaryHex: '#F78CA0',
    nodes: [
      { label: 'Parties prenantes', sub: 'Source de légitimité', iconKey: 'balance' },
      { label: 'Conseil', sub: 'Redevabilité ultime', iconKey: 'gouvernance' },
      { label: 'Comité d’audit', sub: 'Appétence & stratégie', iconKey: 'strategie' },
    ],
  },
  {
    itemCode: 'A3.2',
    slideOrder: 12,
    groupId: 'A3',
    title: 'Chaîne de Redevabilité : Délégation & Comptes Rendus',
    subtitle: 'Slide 12 · Flux descendants et remontée indépendante',
    threePreset: 'governance-crown',
    paperPreset: 'svg-trace-flow',
    threeTitle: 'Circuit 3D de Redevabilité',
    threeNote: 'Flux lumineux ascendants et descendants entre Conseil, Direction et Audit interne.',
    paperTitle: 'Boucle vectorielle de Redevabilité',
    paperNote: 'Tracé continu des délégations descendantes et des comptes rendus ascendants.',
    accentHex: '#38BDF8',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Délégation', sub: 'Conseil → Direction', iconKey: 'gouvernance' },
      { label: 'Exécution', sub: '1re & 2e lignes', iconKey: 'controle' },
      { label: 'Reporting', sub: 'Remontée résultats', iconKey: 'programme' },
      { label: 'Assurance', sub: 'Audit → Conseil', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A3.3',
    slideOrder: 13,
    groupId: 'A3',
    title: 'Trois Mots-Clés : Intégrité, Leadership, Transparence',
    subtitle: 'Slide 13 · Culture éthique et exemplarité au sommet',
    threePreset: 'governance-crown',
    paperPreset: 'pyramid-cascade',
    threeTitle: 'Triade 3D du Conseil',
    threeNote: 'Trois colonnes architecturales soutenant le fronton : Intégrité, Leadership, Transparence.',
    paperTitle: 'Piliers vectoriels du Conseil',
    paperNote: 'Élévation progressive des trois valeurs clés exigées de l’organe de gouvernance.',
    accentHex: '#E0485A',
    secondaryHex: '#FDECEF',
    nodes: [
      { label: 'Intégrité', sub: 'Culture éthique', iconKey: 'balance' },
      { label: 'Leadership', sub: 'Impulsion stratégique', iconKey: 'gouvernance' },
      { label: 'Transparence', sub: 'Clarté des comptes', iconKey: 'norme' },
    ],
  },
  {
    itemCode: 'A3.4',
    slideOrder: 14,
    groupId: 'A3',
    title: 'Relation avec l’Audit : Principe 8 & Norme 8.1',
    subtitle: 'Slide 14 · Supervision directe, charte, budget et accès sans entrave',
    threePreset: 'governance-crown',
    paperPreset: 'pyramid-cascade',
    threeTitle: 'Lien 3D Conseil ↔ Audit Interne',
    threeNote: 'Pont direct entre la coupole du Conseil et la 3e ligne conformément à la Norme 8.1.',
    paperTitle: 'Architecture Norme 8.1 en cascade',
    paperNote: 'Tracé vectoriel des attributs de supervision : charte, plan d’audit, budget et nomination.',
    accentHex: '#7C5CFF',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Norme 8.1', sub: 'Lien direct Conseil', iconKey: 'norme' },
      { label: 'Charte & Plan', sub: 'Approbation Conseil', iconKey: 'programme' },
      { label: 'Ressources', sub: 'Budget & nomination RAI', iconKey: 'gouvernance' },
    ],
  },
  {
    itemCode: 'A3.5',
    slideOrder: 15,
    groupId: 'A3',
    title: 'Piège CIA : Gouvernance vs Direction Générale',
    subtitle: 'Slide 15 · Superviser (au-dessus des lignes) vs Gérer au quotidien',
    threePreset: 'governance-crown',
    paperPreset: 'comparison-morph',
    threeTitle: 'Séparation 3D Conseil / Direction',
    threeNote: 'Élévation nette plaçant l’organe de gouvernance au-dessus des lignes opérationnelles.',
    paperTitle: 'Comparaison vectorielle Conseil vs DG',
    paperNote: 'Dédoublement visuel opposant la supervision du Conseil à la gestion de la Direction.',
    accentHex: '#F59E0B',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Gouvernance', sub: 'Supervise & oriente', iconKey: 'gouvernance' },
      { label: 'Frontière nette', sub: 'Non-immixtion', iconKey: 'balance' },
      { label: 'Direction DG', sub: 'Gère & exécute', iconKey: 'programme' },
    ],
  },
  {
    itemCode: 'A4.1',
    slideOrder: 16,
    groupId: 'A4',
    title: 'Définition de la Première Ligne (Opérations)',
    subtitle: 'Slide 16 · Produits/services clients et gestion quotidienne des risques',
    threePreset: 'three-lines-pillars',
    paperPreset: 'svg-trace-flow',
    threeTitle: 'Première Ligne en action 3D',
    threeNote: 'Mise en avant de la 1re colonne opérationnelle au plus près des clients et des processus.',
    paperTitle: 'Flux opérationnel de la 1re Ligne',
    paperNote: 'Tracé vectoriel reliant managers opérationnels, processus clients et maîtrise quotidienne.',
    accentHex: '#EC4899',
    secondaryHex: '#22C55E',
    nodes: [
      { label: 'Managers', sub: 'Propriétaires processus', iconKey: 'programme' },
      { label: 'Clients', sub: 'Produits & services', iconKey: 'strategie' },
      { label: 'Risques jour', sub: 'Maîtrise directe', iconKey: 'controle' },
    ],
  },
  {
    itemCode: 'A4.2',
    slideOrder: 17,
    groupId: 'A4',
    title: 'Responsabilités Concrètes de la 1re Ligne',
    subtitle: 'Slide 17 · 4 volets : Dialogue · Risques · Contrôles · Conformité',
    threePreset: 'three-lines-pillars',
    paperPreset: 'pyramid-cascade',
    threeTitle: 'Les 4 volets 3D de la 1re Ligne',
    threeNote: 'Quatre modules solidaires illustrant les responsabilités complètes des opérationnels.',
    paperTitle: 'Cascade des 4 responsabilités',
    paperNote: 'Empilement vectoriel des 4 volets : dialogue Conseil, risques, contrôles, conformité.',
    accentHex: '#E0485A',
    secondaryHex: '#38BDF8',
    nodes: [
      { label: '1. Dialogue', sub: 'Alerter le Conseil', iconKey: 'gouvernance' },
      { label: '2. Risques', sub: 'Gérer au quotidien', iconKey: 'risque' },
      { label: '3. Contrôles', sub: 'Maintenir le dispositif', iconKey: 'controle' },
      { label: '4. Conformité', sub: 'Respect lois & éthique', iconKey: 'norme' },
    ],
  },
  {
    itemCode: 'A4.3',
    slideOrder: 18,
    groupId: 'A4',
    title: 'Exemples Concrets de 1re Ligne par Secteur',
    subtitle: 'Slide 18 · Banque, Industrie, Santé, Public & Achats',
    threePreset: 'shield-controls',
    paperPreset: 'comparison-morph',
    threeTitle: 'Bouclier terrain multisectoriel',
    threeNote: 'Bouclier 3D facetté entouré des cas concrets : agence bancaire, usine, hôpital, achats.',
    paperTitle: 'Cartographie vectorielle sectorielle',
    paperNote: 'Apparition comparée des rôles de 1re ligne à travers 4 secteurs d’examen CIA.',
    accentHex: '#38BDF8',
    secondaryHex: '#22C55E',
    nodes: [
      { label: 'Banque', sub: 'Chargé crédit / agence', iconKey: 'balance' },
      { label: 'Industrie', sub: 'Chef de production', iconKey: 'programme' },
      { label: 'Santé', sub: 'Chef de service soins', iconKey: 'controle' },
      { label: 'Achats', sub: 'Réception & validation', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A4.4',
    slideOrder: 19,
    groupId: 'A4',
    title: 'Contrôles Intégrés : Préventifs, Détectifs, Correctifs',
    subtitle: 'Slide 19 · Séparation des tâches, seuils, double signature et rapprochements',
    threePreset: 'shield-controls',
    paperPreset: 'risk-wave-control',
    threeTitle: 'Bouclier multicouche 3D des Contrôles',
    threeNote: 'Défense 3D à 3 strates : contrôles préventifs, détectifs et correctifs intégrés aux flux.',
    paperTitle: 'Atténuation de l’onde de risque par les contrôles',
    paperNote: 'Chaque contrôle intégré (préventif, détectif, correctif) réduit la vague sous le seuil.',
    accentHex: '#22C55E',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Préventifs', sub: 'Bloquer avant l’erreur', iconKey: 'controle' },
      { label: 'Détectifs', sub: 'Rapprochements & PV', iconKey: 'preuves' },
      { label: 'Correctifs', sub: 'Corriger les écarts', iconKey: 'programme' },
    ],
  },
  {
    itemCode: 'A4.5',
    slideOrder: 20,
    groupId: 'A4',
    title: 'Piège CIA : Propriété du Contrôle Interne',
    subtitle: 'Slide 20 · La direction (1re ligne) est propriétaire, jamais l’audit interne',
    threePreset: 'shield-controls',
    paperPreset: 'risk-wave-control',
    threeTitle: 'Bouclier de Propriété du Contrôle',
    threeNote: 'Le bouclier du contrôle reste ancré côté Direction/1re ligne, distinct de la 3e ligne.',
    paperTitle: 'Frontière de responsabilité sur les contrôles',
    paperNote: 'Animation vectorielle démontrant pourquoi l’audit évalue sans jamais concevoir ni gérer.',
    accentHex: '#EF4444',
    secondaryHex: '#22C55E',
    nodes: [
      { label: 'Direction 1re L.', sub: 'Propriétaire des contrôles', iconKey: 'controle' },
      { label: 'Audit 3e L.', sub: 'Évalue l’efficacité', iconKey: 'preuves' },
      { label: 'Piège évité', sub: 'Zéro auto-révision', iconKey: 'risque' },
    ],
  },
  {
    itemCode: 'A5.1',
    slideOrder: 21,
    groupId: 'A5',
    title: 'Définition de la Deuxième Ligne (Support & Challenge)',
    subtitle: 'Slide 21 · Expertise, soutien, suivi et remise en question constructive',
    threePreset: 'three-lines-pillars',
    paperPreset: 'svg-trace-flow',
    threeTitle: 'Colonne 3D de la Deuxième Ligne',
    threeNote: 'Mise en lumière de la 2e ligne comme fonction d’appui méthodologique et de challenge.',
    paperTitle: 'Tracé vectoriel Expertise & Challenge',
    paperNote: 'Flux bidirectionnel entre la 2e ligne (cadres/suivi) et la 1re ligne (exécution).',
    accentHex: '#EC4899',
    secondaryHex: '#7C5CFF',
    nodes: [
      { label: 'Expertise', sub: 'Méthodes & outils', iconKey: 'norme' },
      { label: 'Suivi', sub: 'Indicateurs & alertes', iconKey: 'risque' },
      { label: 'Challenge', sub: 'Remise en question', iconKey: 'balance' },
    ],
  },
  {
    itemCode: 'A5.2',
    slideOrder: 22,
    groupId: 'A5',
    title: 'Statut et Limites de la Deuxième Ligne',
    subtitle: 'Slide 22 · Souplesse d’organisation et dépendance hiérarchique à la DG',
    threePreset: 'evolution-orbit',
    paperPreset: 'risk-wave-control',
    threeTitle: 'Orbite de souplesse de la 2e Ligne',
    threeNote: 'Anneaux illustrant la séparation ou fusion possible de la 2e ligne selon l’entité.',
    paperTitle: 'Limites de l’indépendance en 2e Ligne',
    paperNote: 'Onde vectorielle marquant le rattachement à la Direction générale (≠ 3e ligne).',
    accentHex: '#F59E0B',
    secondaryHex: '#38BDF8',
    nodes: [
      { label: 'Séparée', sub: 'Équipes Risques dédiées', iconKey: 'risque' },
      { label: 'Fusionnée', sub: 'Petites organisations', iconKey: 'programme' },
      { label: 'Limite clé', sub: 'Rattachée à la DG', iconKey: 'balance' },
    ],
  },
  {
    itemCode: 'A5.3',
    slideOrder: 23,
    groupId: 'A5',
    title: 'Rôles Typiques de la Deuxième Ligne',
    subtitle: 'Slide 23 · Cadres, politiques, cartographie, appui et surveillance',
    threePreset: 'shield-controls',
    paperPreset: 'comparison-morph',
    threeTitle: 'Boîte à outils 3D de la 2e Ligne',
    threeNote: 'Structure modulaire représentant cadres, méthodologies, KRI et accompagnement.',
    paperTitle: 'Transformation Cadre → Surveillance',
    paperNote: 'Passage animé de la conception des politiques au suivi des seuils et alertes.',
    accentHex: '#7C5CFF',
    secondaryHex: '#EC4899',
    nodes: [
      { label: 'Politiques', sub: 'Cadres & méthodes', iconKey: 'norme' },
      { label: 'Cartographie', sub: 'Risques & seuils KRI', iconKey: 'risque' },
      { label: 'Surveillance', sub: 'Alerte & consolidation', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A5.4',
    slideOrder: 24,
    groupId: 'A5',
    title: 'Objectivité Relative de la Deuxième Ligne',
    subtitle: 'Slide 24 · Distance utile aux opérations mais pas d’indépendance complète',
    threePreset: 'evolution-orbit',
    paperPreset: 'risk-wave-control',
    threeTitle: 'Spectre 3D d’Objectivité (2e vs 3e Ligne)',
    threeNote: 'Positionnement orbital contrastant la distance relative de la 2e ligne avec l’indépendance totale.',
    paperTitle: 'Courbe d’objectivité relative',
    paperNote: 'Seuil comparant l’objectivité partielle (2e ligne) à l’indépendance statutaire (3e ligne).',
    accentHex: '#38BDF8',
    secondaryHex: '#F59E0B',
    nodes: [
      { label: '2e Ligne', sub: 'Objectivité relative', iconKey: 'balance' },
      { label: 'Limite DG', sub: 'Lien hiérarchique', iconKey: 'gouvernance' },
      { label: '3e Ligne', sub: 'Indépendance complète', iconKey: 'preuves' },
    ],
  },
  {
    itemCode: 'A5.5',
    slideOrder: 25,
    groupId: 'A5',
    title: 'Exemples Concrets de 2e Ligne par Secteur',
    subtitle: 'Slide 25 · Conformité LCB-FT, CRO/Risques, RSSI, Qualité HSE & DPO',
    threePreset: 'shield-controls',
    paperPreset: 'pyramid-cascade',
    threeTitle: 'Écosystème 3D des fonctions de 2e Ligne',
    threeNote: 'Quatre satellites fonctionnels (Conformité, Risques, RSSI, Qualité/DPO) autour du noyau.',
    paperTitle: 'Déploiement sectoriel de la 2e Ligne',
    paperNote: 'Cascade vectorielle des métiers de 2e ligne : Conformité, CRO, RSSI et Qualité/HSE.',
    accentHex: '#EC4899',
    secondaryHex: '#22C55E',
    nodes: [
      { label: 'Conformité', sub: 'LCB-FT & éthique', iconKey: 'norme' },
      { label: 'Risk Mgmt', sub: 'CRO & cartographie', iconKey: 'risque' },
      { label: 'RSSI / SSI', sub: 'Cybersécurité', iconKey: 'controle' },
      { label: 'Qualité / DPO', sub: 'HSE & RGPD', iconKey: 'preuves' },
    ],
  },
];

const MODEL_BY_ITEM_CODE = new Map(
  CIA_COURSE_MODELISATIONS.map((m) => [m.itemCode, m])
);

export const CIA_FIRST_25_MOTION_SPECS: CiaSlideMotionSpec[] = RAW_25_SLIDE_SEEDS.map((seed) => {
  const matched = MODEL_BY_ITEM_CODE.get(seed.itemCode);
  return {
    ...seed,
    svgMarkup: matched?.svgMarkup ?? CIA_VECTOR_ICONS.gouvernance,
    svgCaption: matched?.caption ?? seed.subtitle,
  };
});

const MOTION_SPEC_BY_CODE = new Map(
  CIA_FIRST_25_MOTION_SPECS.map((spec) => [spec.itemCode, spec])
);

export function getCiaSlideMotionSpec(itemCode: string): CiaSlideMotionSpec | undefined {
  return MOTION_SPEC_BY_CODE.get(itemCode);
}

export const CIA_FIRST_25_SLIDE_CODES = CIA_FIRST_25_MOTION_SPECS.map((s) => s.itemCode);
