import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (p: string) => readFileSync(resolve(__dirname, p), 'utf8')

function oklchToRgb(s: string): [number, number, number] {
  const m = s.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/)
  if (!m) throw new Error(`bad oklch: ${s}`)
  const [L, C, h] = [+m[1], +m[2], (+m[3] * Math.PI) / 180]
  const a = C * Math.cos(h), b = C * Math.sin(h)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const mm = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const ss = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  const lin = [
    4.0767416621 * l - 3.3077115913 * mm + 0.2309699292 * ss,
    -1.2684380046 * l + 2.6097574011 * mm - 0.3413193965 * ss,
    -0.0041960863 * l - 0.7034186147 * mm + 1.707614701 * ss,
  ]
  return lin.map((v) => {
    const c = Math.min(1, Math.max(0, v))
    return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055
  }) as [number, number, number]
}

const lum = ([r, g, b]: number[]) => {
  const f = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)
}
const contrast = (a: string, b: string) => {
  const [x, y] = [lum(oklchToRgb(a)), lum(oklchToRgb(b))].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}

const css = read('./index.css')
const dark = css.match(/\.dark\s*\{([^}]*)\}/)![1]
const tok = (n: string) => dark.match(new RegExp(`--${n}: *([^;]+);`))![1].trim()

describe('dark theme', () => {
  it('index.html is dark-first and titled', () => {
    const html = read('../index.html')
    expect(html).toMatch(/<html[^>]*class="dark"/)
    expect(html).toContain('<meta name="color-scheme" content="dark"')
    expect(html).toContain('<title>FlagPilot</title>')
  })

  it('converter self-check', () => {
    expect(oklchToRgb('oklch(1 0 0)').map((v) => Math.round(v * 255))).toEqual([255, 255, 255])
    expect(oklchToRgb('oklch(0 0 0)').map((v) => Math.round(v * 255))).toEqual([0, 0, 0])
    expect(contrast('oklch(1 0 0)', 'oklch(0 0 0)')).toBeCloseTo(21, 0)
  })

  it.each([
    ['foreground', 'background'],
    ['foreground', 'card'],
    ['muted-foreground', 'background'],
    ['muted-foreground', 'card'],
    ['muted-foreground', 'muted'],
    ['primary-foreground', 'primary'],
    ['secondary-foreground', 'secondary'],
    ['card-foreground', 'card'],
  ])('%s on %s >= 4.5', (fg, bg) => {
    expect(contrast(tok(fg), tok(bg))).toBeGreaterThanOrEqual(4.5)
  })

  it('ring on background >= 3', () => {
    expect(contrast(tok('ring'), tok('background'))).toBeGreaterThanOrEqual(3)
  })
})
