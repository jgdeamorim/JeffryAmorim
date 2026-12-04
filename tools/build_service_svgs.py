#!/usr/bin/env python3
"""Gera 12 SVGs animados de bloco (800x533) e 12 SVG banners panoramicos (1440x380) para as paginas de servicos."""

import html
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from build_services import SERVICES  # noqa: E402

OUT_DIR = ROOT / "public" / "assets" / "images" / "servicos"


def short_label(text: str, max_len: int = 34) -> str:
    clean = text.strip()
    if len(clean) <= max_len:
        return html.escape(clean)
    return html.escape(clean[: max_len - 1].rstrip() + "…")


def render_block_svg(svc: dict, idx: int) -> str:
    title = html.escape(svc["name"])
    pillar = html.escape(svc["pillar"])
    d1 = short_label(svc["deliverables"][0], 30)
    d2 = short_label(svc["deliverables"][1], 30)
    d3 = short_label(svc["deliverables"][2], 30)
    s1 = short_label(svc["steps"][0][0], 22)
    s2 = short_label(svc["steps"][1][0], 22)
    s3 = short_label(svc["steps"][2][0], 22)

    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 533" width="800" height="533" role="img" aria-labelledby="t-{idx} d-{idx}">
  <title id="t-{idx}">{title} — Arquitetura e Fluxo</title>
  <desc id="d-{idx}">Diagrama animado dos entregáveis e etapas de {title} ({pillar}).</desc>
  <defs>
    <radialGradient id="glow-{idx}" cx="55%" cy="48%" r="55%">
      <stop offset="0%" stop-color="#00FFC2" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="#00FFC2" stop-opacity="0.03"/>
      <stop offset="100%" stop-color="#0C0C0C" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="beam-{idx}" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00FFC2" stop-opacity="0"/>
      <stop offset="50%" stop-color="#00FFC2" stop-opacity="1"/>
      <stop offset="100%" stop-color="#7BFFDF" stop-opacity="0"/>
    </linearGradient>
    <pattern id="grid-{idx}" width="24" height="24" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="#FFFFFF" fill-opacity="0.07"/>
    </pattern>
    <filter id="soft-{idx}" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="3.5" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <style>
    .track {{ fill: none; stroke: #252B33; stroke-width: 1.8; }}
    .beam {{ fill: none; stroke: url(#beam-{idx}); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 52 240; animation: flow-{idx} 3s linear infinite; filter: url(#soft-{idx}); }}
    .b2 {{ animation-delay: -1s; }}
    .b3 {{ animation-delay: -2s; }}
    .pulse {{ transform-origin: 420px 258px; animation: pulse-{idx} 3.2s ease-in-out infinite; }}
    .dot {{ animation: blink-{idx} 1.8s ease-in-out infinite; }}
    .card {{ fill: #14171D; stroke: #2B323C; stroke-width: 1.5; }}
    .lbl {{ font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; font-size: 13px; font-weight: 600; fill: #F3F4F6; }}
    .sub {{ font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; font-size: 11px; fill: #9CA3AF; }}
    .mono {{ font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 11px; fill: #9CA3AF; }}
    @keyframes flow-{idx} {{ from {{ stroke-dashoffset: 292; }} to {{ stroke-dashoffset: 0; }} }}
    @keyframes pulse-{idx} {{ 0%, 100% {{ transform: scale(1); opacity: 0.45; }} 50% {{ transform: scale(1.12); opacity: 0.85; }} }}
    @keyframes blink-{idx} {{ 0%, 100% {{ opacity: 1; }} 50% {{ opacity: 0.35; }} }}
    @media (prefers-reduced-motion: reduce) {{ .beam, .pulse, .dot {{ animation: none; }} }}
  </style>
  <rect width="800" height="533" rx="20" fill="#0C0C0C"/>
  <rect width="800" height="533" rx="20" fill="url(#grid-{idx})"/>
  <rect width="800" height="533" rx="20" fill="url(#glow-{idx})"/>
  <rect x="1" y="1" width="798" height="531" rx="19" fill="none" stroke="#1F242A" stroke-width="1.5"/>

  <text x="44" y="54" class="mono" style="fill:#00FFC2;">{pillar.upper()}</text>
  <text x="44" y="80" class="lbl" style="font-size:18px;">{title}</text>

  <path class="track" d="M 272 156 C 330 156, 336 248, 376 254"/>
  <path class="track" d="M 272 258 L 374 258"/>
  <path class="track" d="M 272 360 C 330 360, 336 268, 376 262"/>
  <path class="track" d="M 466 258 L 548 258"/>

  <path class="beam" d="M 272 156 C 330 156, 336 248, 376 254"/>
  <path class="beam b2" d="M 272 258 L 374 258"/>
  <path class="beam b3" d="M 272 360 C 330 360, 336 268, 376 262"/>
  <path class="beam b2" d="M 466 258 L 548 258"/>

  <g transform="translate(44, 124)">
    <rect class="card" width="228" height="64" rx="12"/>
    <circle cx="24" cy="32" r="9" fill="#00FFC2" fill-opacity="0.14" stroke="#00FFC2"/>
    <path d="M20 32l3 3 5-6" fill="none" stroke="#00FFC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="42" y="29" class="lbl" style="font-size:12px;">{s1}</text>
    <text x="42" y="46" class="sub">{d1}</text>
  </g>

  <g transform="translate(44, 226)">
    <rect class="card" width="228" height="64" rx="12"/>
    <circle cx="24" cy="32" r="9" fill="#00FFC2" fill-opacity="0.14" stroke="#00FFC2"/>
    <path d="M20 32l3 3 5-6" fill="none" stroke="#00FFC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="42" y="29" class="lbl" style="font-size:12px;">{s2}</text>
    <text x="42" y="46" class="sub">{d2}</text>
  </g>

  <g transform="translate(44, 328)">
    <rect class="card" width="228" height="64" rx="12"/>
    <circle cx="24" cy="32" r="9" fill="#00FFC2" fill-opacity="0.14" stroke="#00FFC2"/>
    <path d="M20 32l3 3 5-6" fill="none" stroke="#00FFC2" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="42" y="29" class="lbl" style="font-size:12px;">{s3}</text>
    <text x="42" y="46" class="sub">{d3}</text>
  </g>

  <circle class="pulse" cx="420" cy="258" r="52" fill="none" stroke="#00FFC2" stroke-width="1.5"/>
  <circle cx="420" cy="258" r="44" fill="#12141A" stroke="#00FFC2" stroke-width="2" filter="url(#soft-{idx})"/>
  <text x="420" y="254" text-anchor="middle" class="lbl" style="fill:#00FFC2;font-size:13px;">EDGE</text>
  <text x="420" y="271" text-anchor="middle" class="mono" style="font-size:10px;fill:#E5E7EB;">ENGINE</text>

  <g transform="translate(548, 186)">
    <rect width="208" height="144" rx="14" fill="#14171D" stroke="#00FFC2" stroke-opacity="0.65" stroke-width="1.75"/>
    <rect x="16" y="16" width="84" height="22" rx="11" fill="#00FFC2" fill-opacity="0.14"/>
    <circle class="dot" cx="28" cy="27" r="3.5" fill="#00FFC2"/>
    <text x="38" y="31" class="mono" style="fill:#00FFC2;font-size:10px;font-weight:700;">ATIVO</text>
    <text x="16" y="62" class="lbl" style="font-size:14px;">Entrega Contínua</text>
    <text x="16" y="82" class="sub">Performance, escala e</text>
    <text x="16" y="98" class="sub">conversão mensurável</text>
    <line x1="16" y1="118" x2="192" y2="118" stroke="#252B33" stroke-width="4" stroke-linecap="round"/>
    <line x1="16" y1="118" x2="162" y2="118" stroke="#00FFC2" stroke-width="4" stroke-linecap="round"/>
  </g>

  <text x="44" y="492" class="mono">JEFERSON AMORIM · ENGENHARIA DIGITAL</text>
  <text x="756" y="492" text-anchor="end" class="mono" style="fill:#00FFC2;">READY TO SCALE</text>
</svg>
'''


def render_hero_bg_svg(svc: dict, idx: int) -> str:
    # Panoramic 1440x380 SVG with clean dark left zone for H1/breadcrumb and geometric vector glow on the right.
    offset = (idx % 4) * 28
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 380" width="1440" height="380" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="hbg-{idx}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0B0D11"/>
      <stop offset="55%" stop-color="#0E141C"/>
      <stop offset="100%" stop-color="#091E1B"/>
    </linearGradient>
    <radialGradient id="hrg-{idx}" cx="82%" cy="48%" r="42%">
      <stop offset="0%" stop-color="#00FFC2" stop-opacity="0.22"/>
      <stop offset="55%" stop-color="#00FFC2" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="#0B0D11" stop-opacity="0"/>
    </radialGradient>
    <pattern id="hgrid-{idx}" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#FFFFFF" stroke-opacity="0.035" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1440" height="380" fill="url(#hbg-{idx})"/>
  <rect width="1440" height="380" fill="url(#hgrid-{idx})"/>
  <rect width="1440" height="380" fill="url(#hrg-{idx})"/>

  <g opacity="0.55">
    <circle cx="{1160 - offset}" cy="190" r="150" fill="none" stroke="#00FFC2" stroke-opacity="0.22" stroke-width="1.2"/>
    <circle cx="{1160 - offset}" cy="190" r="102" fill="none" stroke="#00FFC2" stroke-opacity="0.35" stroke-dasharray="8 8" stroke-width="1.5"/>
    <circle cx="{1160 - offset}" cy="190" r="54" fill="#00FFC2" fill-opacity="0.08" stroke="#00FFC2" stroke-opacity="0.55" stroke-width="1.5"/>
    <path d="M 760 {260 - offset // 2} C 900 {260 - offset // 2}, 960 190, {1160 - offset} 190" fill="none" stroke="#00FFC2" stroke-opacity="0.32" stroke-width="1.6"/>
    <path d="M 820 {120 + offset // 2} C 940 {120 + offset // 2}, 980 190, {1160 - offset} 190" fill="none" stroke="#FFFFFF" stroke-opacity="0.16" stroke-width="1.2"/>
    <circle cx="{1160 - offset}" cy="190" r="6" fill="#00FFC2"/>
    <circle cx="880" cy="222" r="4" fill="#00FFC2" fill-opacity="0.8"/>
    <circle cx="960" cy="148" r="3.5" fill="#FFFFFF" fill-opacity="0.5"/>
  </g>
</svg>
'''


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    for idx, svc in enumerate(SERVICES):
        base = svc["slug"].replace("servico-", "").replace(".html", "")
        block_path = OUT_DIR / f"{base}-block-animated.svg"
        hero_path = OUT_DIR / f"{base}-hero-bg.svg"
        block_path.write_text(render_block_svg(svc, idx), encoding="utf-8")
        hero_path.write_text(render_hero_bg_svg(svc, idx), encoding="utf-8")
    print(f"Generated 24 SVGs (12 animated block + 12 panoramic hero) in {OUT_DIR.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
