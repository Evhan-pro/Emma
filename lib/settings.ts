import pool from '@/lib/db'

export async function getSettings(): Promise<Record<string, string>> {
  try {
    const { rows } = await pool.query(`SELECT key, value FROM site_settings`)
    const map: Record<string, string> = {}
    rows.forEach((r: any) => { map[r.key] = r.value })
    return map
  } catch {
    return {}
  }
}

export function buildCssVars(s: Record<string, string>): string {
  const vars: string[] = []

  // ─── Couleurs ────────────────────────────────────────────────
  if (s.color_terra)      vars.push(`--terra:${s.color_terra}`)
  if (s.color_coral)      vars.push(`--coral:${s.color_coral}`)
  if (s.color_bordeaux)   vars.push(`--bordeaux:${s.color_bordeaux}`)
  if (s.color_ocre)       vars.push(`--ocre:${s.color_ocre}`)
  if (s.color_ambre)      vars.push(`--ambre:${s.color_ambre}`)
  if (s.color_ivory)      vars.push(`--ivory:${s.color_ivory}`)
  if (s.color_ivory_dark) vars.push(`--ivory-dark:${s.color_ivory_dark}`)
  if (s.color_blanc)      vars.push(`--blanc:${s.color_blanc}`)
  if (s.color_brun)       vars.push(`--brun:${s.color_brun}`)
  if (s.color_brun_light) vars.push(`--brun-light:${s.color_brun_light}`)
  if (s.color_gris_chaud) vars.push(`--gris-chaud:${s.color_gris_chaud}`)

  // ─── Catégories ──────────────────────────────────────────────
  if (s.color_cat_identite) vars.push(`--cat-identite:${s.color_cat_identite}`)
  if (s.color_cat_web)      vars.push(`--cat-web:${s.color_cat_web}`)
  if (s.color_cat_edition)  vars.push(`--cat-edition:${s.color_cat_edition}`)
  if (s.color_cat_affiche)  vars.push(`--cat-affiche:${s.color_cat_affiche}`)
  if (s.color_cat_logo)     vars.push(`--cat-logo:${s.color_cat_logo}`)

  // ─── Typographie ─────────────────────────────────────────────
  if (s.font_size_hero)    vars.push(`--font-size-hero:${s.font_size_hero}vw`)
  if (s.font_size_h1)      vars.push(`--font-size-h1:${s.font_size_h1}px`)
  if (s.font_size_h2)      vars.push(`--font-size-h2:${s.font_size_h2}px`)
  if (s.font_size_h3)      vars.push(`--font-size-h3:${s.font_size_h3}px`)
  if (s.font_size_body)    vars.push(`--font-size-body:${s.font_size_body}px`)
  if (s.font_size_small)   vars.push(`--font-size-small:${s.font_size_small}px`)
  if (s.font_weight_title) vars.push(`--font-weight-title:${s.font_weight_title}`)
  if (s.letter_spacing)    vars.push(`--letter-spacing:${s.letter_spacing}em`)
  if (s.line_height_body)  vars.push(`--line-height-body:${s.line_height_body}`)

  // ─── Espacements ─────────────────────────────────────────────
  if (s.spacing_nav_h)   vars.push(`--nav-h:${s.spacing_nav_h}px`)
  if (s.spacing_section) vars.push(`--spacing-section:${s.spacing_section}px`)
  if (s.border_radius)   vars.push(`--border-radius:${s.border_radius}px`)

  return `:root{${vars.join(';')}}`
}