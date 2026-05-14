// Mapping page → clés de settings affichées dans la sidebar
export const PAGE_SETTINGS: Record<string, string[]> = {
  '/': [
    'hero_name',
    'hero_subtitle',
    'hero_tagline',
    'color_terra',
    'color_coral',
    'color_ivory',
    'color_brun',
    'color_gris_chaud',
    'font_size_hero',
    'font_weight_title',
    'letter_spacing',
    'nav_logo',
    'nav_link_home',
    'nav_link_projets',
    'nav_link_focus',
    'nav_link_apropos',
    'spacing_nav_h',
  ],
  '/projets': [
    'color_terra',
    'color_ivory',
    'color_brun',
    'color_cat_identite',
    'color_cat_web',
    'color_cat_edition',
    'color_cat_affiche',
    'color_cat_logo',
    'font_size_h1',
    'font_size_h3',
    'border_radius',
  ],
  '/focus': [
    'color_terra',
    'color_coral',
    'color_ivory',
    'color_brun',
    'color_cat_identite',
    'color_cat_web',
    'color_cat_edition',
    'color_cat_affiche',
    'color_cat_logo',
    'orizon_tag',
    'orizon_title',
    'orizon_subtitle',
    'orizon_stat1_num',
    'orizon_stat1_label',
    'orizon_stat2_num',
    'orizon_stat2_label',
    'orizon_stat3_num',
    'orizon_stat3_label',
    'orizon_desc1',
    'orizon_desc2',
    'font_size_h1',
    'font_size_body',
    'border_radius',
  ],
  '/a-propos': [
    'color_terra',
    'color_ivory',
    'color_ivory_dark',
    'color_brun',
    'color_brun_light',
    'color_gris_chaud',
    'font_size_h1',
    'font_size_h2',
    'font_size_body',
    'font_size_small',
    'line_height_body',
    'font_weight_title',
    'spacing_section',
    'border_radius',
  ],
}

export type SettingType = 'color' | 'range' | 'text' | 'textarea'

export interface SettingMeta {
  label: string
  category: string
  type: SettingType
}

export const SETTING_LABELS: Record<string, SettingMeta> = {
  // ─── Hero ────────────────────────────────────────────────────
  hero_name:          { label: 'Votre nom',                    category: 'Page d\'accueil — Hero',  type: 'text' },
  hero_subtitle:      { label: 'Votre métier / sous-titre',    category: 'Page d\'accueil — Hero',  type: 'text' },
  hero_tagline:       { label: 'Ligne de spécialités',         category: 'Page d\'accueil — Hero',  type: 'text' },

  // ─── Navbar ──────────────────────────────────────────────────
  nav_logo:           { label: 'Nom dans la barre de nav',     category: 'Navigation',              type: 'text' },
  nav_link_home:      { label: 'Label lien Accueil',           category: 'Navigation',              type: 'text' },
  nav_link_projets:   { label: 'Label lien Projets',           category: 'Navigation',              type: 'text' },
  nav_link_focus:     { label: 'Label lien Focus',             category: 'Navigation',              type: 'text' },
  nav_link_apropos:   { label: 'Label lien À propos',          category: 'Navigation',              type: 'text' },

  // ─── Couleurs principales ─────────────────────────────────────
  color_terra:        { label: 'Couleur principale (liens, accents)', category: 'Couleurs',         type: 'color' },
  color_coral:        { label: 'Couleur secondaire (hero, highlights)', category: 'Couleurs',       type: 'color' },
  color_bordeaux:     { label: 'Couleur sombre (hover boutons)',  category: 'Couleurs',             type: 'color' },
  color_ocre:         { label: 'Couleur tertiaire',              category: 'Couleurs',              type: 'color' },
  color_ivory:        { label: 'Fond principal des pages',       category: 'Couleurs',              type: 'color' },
  color_ivory_dark:   { label: 'Fond secondaire (sections)',     category: 'Couleurs',              type: 'color' },
  color_blanc:        { label: 'Fond cartes & panneaux',         category: 'Couleurs',              type: 'color' },
  color_brun:         { label: 'Couleur texte principal',        category: 'Couleurs',              type: 'color' },
  color_brun_light:   { label: 'Couleur texte secondaire',       category: 'Couleurs',              type: 'color' },
  color_gris_chaud:   { label: 'Couleur texte discret',          category: 'Couleurs',              type: 'color' },

  // ─── Catégories ───────────────────────────────────────────────
  color_cat_identite: { label: 'Badge "Identité"',              category: 'Badges catégories',     type: 'color' },
  color_cat_web:      { label: 'Badge "Web"',                   category: 'Badges catégories',     type: 'color' },
  color_cat_edition:  { label: 'Badge "Édition"',               category: 'Badges catégories',     type: 'color' },
  color_cat_affiche:  { label: 'Badge "Affiche"',               category: 'Badges catégories',     type: 'color' },
  color_cat_logo:     { label: 'Badge "Logo"',                  category: 'Badges catégories',     type: 'color' },

  // ─── Typographie ─────────────────────────────────────────────
  font_size_hero:     { label: 'Taille du grand titre hero',    category: 'Typographie',            type: 'range' },
  font_size_h1:       { label: 'Taille des titres de page',     category: 'Typographie',            type: 'range' },
  font_size_h2:       { label: 'Taille des sous-titres',        category: 'Typographie',            type: 'range' },
  font_size_h3:       { label: 'Taille des titres de section',  category: 'Typographie',            type: 'range' },
  font_size_body:     { label: 'Taille du texte courant',       category: 'Typographie',            type: 'range' },
  font_size_small:    { label: 'Taille des petits textes',      category: 'Typographie',            type: 'range' },
  font_weight_title:  { label: 'Épaisseur des titres (100–900)', category: 'Typographie',           type: 'range' },
  letter_spacing:     { label: 'Espacement entre les lettres',  category: 'Typographie',            type: 'range' },
  line_height_body:   { label: 'Hauteur de ligne (texte)',      category: 'Typographie',            type: 'range' },

  // ─── Orizon ───────────────────────────────────────────────────
  orizon_tag:         { label: 'Étiquette de période',          category: 'Section Orizon',         type: 'text' },
  orizon_title:       { label: 'Titre de la section',           category: 'Section Orizon',         type: 'text' },
  orizon_subtitle:    { label: 'Votre rôle chez Orizon',        category: 'Section Orizon',         type: 'text' },
  orizon_stat1_num:   { label: 'Chiffre 1',                     category: 'Section Orizon',         type: 'text' },
  orizon_stat1_label: { label: 'Label chiffre 1',               category: 'Section Orizon',         type: 'text' },
  orizon_stat2_num:   { label: 'Chiffre 2',                     category: 'Section Orizon',         type: 'text' },
  orizon_stat2_label: { label: 'Label chiffre 2',               category: 'Section Orizon',         type: 'text' },
  orizon_stat3_num:   { label: 'Chiffre 3',                     category: 'Section Orizon',         type: 'text' },
  orizon_stat3_label: { label: 'Label chiffre 3',               category: 'Section Orizon',         type: 'text' },
  orizon_desc1:       { label: 'Paragraphe de description 1',   category: 'Section Orizon',         type: 'textarea' },
  orizon_desc2:       { label: 'Paragraphe de description 2',   category: 'Section Orizon',         type: 'textarea' },

  // ─── Espacements ─────────────────────────────────────────────
  spacing_nav_h:      { label: 'Hauteur de la barre de nav',    category: 'Espacements',            type: 'range' },
  spacing_section:    { label: 'Espacement entre les sections', category: 'Espacements',            type: 'range' },
  border_radius:      { label: 'Arrondi des coins (cartes)',    category: 'Espacements',            type: 'range' },
}

export const RANGE_CONFIG: Record<string, { min: number; max: number; step: number; unit: string; preview?: boolean }> = {
  font_size_hero:    { min: 4,   max: 20,  step: 0.5,  unit: 'vw', preview: true },
  font_size_h1:      { min: 24,  max: 120, step: 1,    unit: 'px', preview: true },
  font_size_h2:      { min: 18,  max: 80,  step: 1,    unit: 'px', preview: true },
  font_size_h3:      { min: 14,  max: 56,  step: 1,    unit: 'px', preview: true },
  font_size_body:    { min: 10,  max: 24,  step: 0.5,  unit: 'px', preview: true },
  font_size_small:   { min: 8,   max: 18,  step: 0.5,  unit: 'px', preview: true },
  font_weight_title: { min: 100, max: 900, step: 100,  unit: '' },
  letter_spacing:    { min: -5,  max: 5,   step: 0.01, unit: 'em' },
  line_height_body:  { min: 1,   max: 3,   step: 0.05, unit: '' },
  spacing_nav_h:     { min: 40,  max: 120, step: 2,    unit: 'px' },
  spacing_section:   { min: 0,   max: 160, step: 4,    unit: 'px' },
  border_radius:     { min: 0,   max: 32,  step: 1,    unit: 'px' },
}