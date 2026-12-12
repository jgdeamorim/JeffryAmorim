#!/usr/bin/env python3
"""
Auditoria profunda Mobile & Tablet via Playwright (medido=verdade).
Mede horizontal overflow, elementos vazando viewport, alvos táteis < 44px,
inputs < 16px, texto cortado/micro-texto, colisões e modal dual-card em mobile.
"""
import argparse
import json
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright

PAGES = [
    ("home", "/"),
    ("sobre", "/sobre.html"),
    ("servicos", "/servicos.html"),
    ("servico-detalhe", "/servico-ui-ux-design-systems.html"),
    ("cases", "/cases.html"),
    ("case-detalhe", "/case-detalhe.html?case=bbqcarioca"),
    ("depoimentos", "/depoimentos.html"),
    ("planos", "/planos.html"),
    ("carreira", "/carreira.html"),
    ("faq", "/perguntas-frequentes.html"),
    ("bio", "/bio.html"),
]

VIEWPORTS = [
    {"name": "android_360", "width": 360, "height": 800, "is_mobile": True, "has_touch": True, "dpr": 3},
    {"name": "iphone_390", "width": 390, "height": 844, "is_mobile": True, "has_touch": True, "dpr": 3},
    {"name": "pixel_412", "width": 412, "height": 915, "is_mobile": True, "has_touch": True, "dpr": 2.625},
    {"name": "ipad_768", "width": 768, "height": 1024, "is_mobile": False, "has_touch": True, "dpr": 2},
]

AUDIT_JS = """
() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const docOverflowX = Math.max(
    document.documentElement.scrollWidth - vw,
    document.body ? document.body.scrollWidth - vw : 0
  );

  const isVisible = (el) => {
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0.5 && r.height > 0.5;
  };

  const describe = (el) => {
    const tag = el.tagName.toLowerCase();
    const id = el.id ? '#' + el.id : '';
    const cls = typeof el.className === 'string' && el.className.trim()
      ? '.' + el.className.trim().split(/\\s+/).slice(0, 3).join('.')
      : '';
    const txt = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\\s+/g, ' ').slice(0, 32);
    return `${tag}${id}${cls}${txt ? ` ("${txt}")` : ''}`;
  };

  // 1. Elements overflowing viewport horizontally
  const overflowing = [];
  for (const el of document.querySelectorAll('body *')) {
    if (!isVisible(el)) continue;
    const style = window.getComputedStyle(el);
    if (el.closest('.sidebar:not(.active):not(.is-open)')) continue;
    if (el.closest('.mobile-menu-layer:not(.is-open) .sidebar')) continue;
    if (el.closest('.agents-modal[hidden]')) continue;
    const r = el.getBoundingClientRect();
    if (r.right > vw + 2 || r.left < -2) {
      // Skip purely decorative background shapes clipped by section overflow:hidden
      let clippedByAncestor = false;
      let p = el.parentElement;
      while (p && p !== document.body) {
        const ps = window.getComputedStyle(p);
        if (['hidden', 'clip', 'auto', 'scroll'].includes(ps.overflowX)) {
          const pr = p.getBoundingClientRect();
          if (pr.right <= vw + 2 && pr.left >= -2) {
            clippedByAncestor = true;
            break;
          }
        }
        p = p.parentElement;
      }
      if (!clippedByAncestor) {
        overflowing.push({
          el: describe(el),
          left: Math.round(r.left),
          right: Math.round(r.right),
          width: Math.round(r.width),
          vw
        });
      }
    }
  }

  // 2. Small tap targets (< 44px in either dimension for interactive controls)
  const smallTargets = [];
  for (const el of document.querySelectorAll('a, button, [role="button"], input[type="submit"], summary')) {
    if (!isVisible(el)) continue;
    if (el.closest('p, li.inline-text')) continue;
    // Skip inline text links inside paragraphs
    if (el.tagName === 'A' && el.parentElement && ['P', 'SPAN'].includes(el.parentElement.tagName) && el.parentElement.innerText.length > el.innerText.length + 10) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 43.5 || r.height < 43.5) {
      smallTargets.push({
        el: describe(el),
        w: Math.round(r.width),
        h: Math.round(r.height)
      });
    }
  }

  // 3. Inputs with font-size < 16px (iOS auto-zoom risk)
  const smallInputs = [];
  for (const el of document.querySelectorAll('input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]), textarea, select')) {
    if (!isVisible(el)) continue;
    const fs = parseFloat(window.getComputedStyle(el).fontSize);
    if (fs < 15.9) {
      smallInputs.push({ el: describe(el), fontSize: Number(fs.toFixed(1)) });
    }
  }

  // 4. Headings / text clipping or micro-text (< 11px)
  const textIssues = [];
  for (const el of document.querySelectorAll('h1, h2, h3, h4, p, span, a, button, li')) {
    if (!isVisible(el)) continue;
    const style = window.getComputedStyle(el);
    const fs = parseFloat(style.fontSize);
    const txt = (el.innerText || '').trim();
    if (!txt) continue;
    if (el.matches('h1, h2, h3') && el.scrollWidth > el.clientWidth + 4 && style.overflowX !== 'visible') {
      textIssues.push({ type: 'heading_clipped', el: describe(el), scrollW: Math.round(el.scrollWidth), clientW: Math.round(el.clientWidth) });
    }
    if (fs < 11 && txt.length > 2 && !el.closest('svg')) {
      textIssues.push({ type: 'micro_text', el: describe(el), fontSize: Number(fs.toFixed(1)) });
    }
  }

  // 5. Fixed .agents-dock vs footer / bottom content check
  let dockInfo = null;
  const dock = document.querySelector('.agents-dock');
  const footer = document.querySelector('footer');
  if (dock && isVisible(dock)) {
    const dr = dock.getBoundingClientRect();
    dockInfo = {
      top: Math.round(dr.top),
      bottom: Math.round(dr.bottom),
      left: Math.round(dr.left),
      right: Math.round(dr.right),
      width: Math.round(dr.width),
      height: Math.round(dr.height),
      vh,
      vw
    };
    if (footer) {
      const fs = window.getComputedStyle(footer);
      dockInfo.footerPaddingBottom = Math.round(parseFloat(fs.paddingBottom) || 0);
    }
  }

  // 6. Media / SVG overflow
  const mediaIssues = [];
  for (const el of document.querySelectorAll('img, svg')) {
    if (!isVisible(el)) continue;
    if (el.closest('button, a, .icon, .fa')) continue;
    const r = el.getBoundingClientRect();
    if (r.width > vw + 2) {
      mediaIssues.push({ el: describe(el), w: Math.round(r.width), vw });
    }
  }

  return {
    vw,
    vh,
    docOverflowX: Math.round(docOverflowX),
    overflowingCount: overflowing.length,
    overflowing: overflowing.slice(0, 10),
    smallTargetsCount: smallTargets.length,
    smallTargets: smallTargets.slice(0, 12),
    smallInputs,
    textIssuesCount: textIssues.length,
    textIssues: textIssues.slice(0, 10),
    mediaIssues: mediaIssues.slice(0, 6),
    dockInfo
  };
}
"""

MODAL_AUDIT_JS = """
() => {
  const modal = document.querySelector('.agents-modal');
  if (!modal || modal.hidden) return { open: false };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const cards = [...modal.querySelectorAll('.agent-pane')].map((c, idx) => {
    const r = c.getBoundingClientRect();
    const btn = c.querySelector('.agent-pane__start-btn');
    const br = btn ? btn.getBoundingClientRect() : null;
    return {
      idx,
      top: Math.round(r.top),
      bottom: Math.round(r.bottom),
      height: Math.round(r.height),
      width: Math.round(r.width),
      fitsInViewport: r.top >= -1 && r.bottom <= vh + 2 && r.left >= -1 && r.right <= vw + 2,
      btnFits: br ? (br.bottom <= r.bottom + 2 && br.height >= 43.5) : false
    };
  });
  const stage = modal.querySelector('.agents-modal__stage');
  const stageScroll = stage ? { scrollHeight: Math.round(stage.scrollHeight), clientHeight: Math.round(stage.clientHeight) } : null;
  return {
    open: true,
    vw,
    vh,
    deviceAttr: document.documentElement.dataset.device || null,
    vvhVar: getComputedStyle(document.documentElement).getPropertyValue('--vvh').trim() || null,
    cards,
    stageScroll
  };
}
"""


def run_audit(base_url: str, output_path: Path | None):
    report = {"base_url": base_url, "results": {}, "modal": {}}
    with sync_playwright() as p:
        chrome_path = "/usr/bin/google-chrome"
        # In this workstation Chrome's crashpad helper can raise SIGTRAP before
        # Playwright creates a page. These flags keep the audit deterministic;
        # they affect only the local test browser, not production Chromium.
        launch_kwargs = {
            "headless": True,
            "args": [
                "--no-sandbox",
                "--disable-setuid-sandbox",
                "--disable-crashpad",
                "--disable-dev-shm-usage",
                "--disable-gpu",
            ],
        }
        if Path(chrome_path).exists():
            launch_kwargs["executable_path"] = chrome_path
        browser = p.chromium.launch(**launch_kwargs)
        for vp in VIEWPORTS:
            ctx = browser.new_context(
                viewport={"width": vp["width"], "height": vp["height"]},
                device_scale_factor=vp["dpr"],
                is_mobile=vp["is_mobile"],
                has_touch=vp["has_touch"],
            )
            page = ctx.new_page()
            vp_res = {}
            for name, path in PAGES:
                url = base_url.rstrip("/") + path
                try:
                    page.goto(url, wait_until="networkidle", timeout=20000)
                    page.wait_for_timeout(350)
                    # Force animations visible so we audit real rendered state
                    page.evaluate("() => { window.scrollTo(0, 0); }")
                    metrics = page.evaluate(AUDIT_JS)
                    vp_res[name] = metrics
                except Exception as exc:
                    vp_res[name] = {"error": str(exc)}

            # Modal dual-card audit on Home
            if vp["is_mobile"]:
                try:
                    page.goto(base_url.rstrip("/") + "/", wait_until="networkidle", timeout=20000)
                    page.wait_for_timeout(300)
                    # "Testar Agentes" (modal comparativo) — o dock agora abre a Lane, não este modal.
                    page.evaluate("() => document.querySelector('.agents-test-link')?.click()")
                    page.wait_for_timeout(500)
                    report["modal"][vp["name"]] = page.evaluate(MODAL_AUDIT_JS)
                    # Widget "Falar com Agente" (Lane): painel dentro do viewport, ao abrir pelo dock.
                    page.goto(base_url.rstrip("/") + "/", wait_until="networkidle", timeout=20000)
                    page.wait_for_timeout(300)
                    dock = page.locator(".agents-dock")
                    if dock.count() > 0:
                        dock.first.click()
                        page.wait_for_selector("#support-widget.is-open, #support-widget:not([hidden])", timeout=6000)
                        page.wait_for_timeout(500)
                        report.setdefault("widget", {})[vp["name"]] = page.evaluate(
                            """() => { const w = document.querySelector('#support-widget'); if (!w) return {open:false};
                            const r = w.getBoundingClientRect(); const small = [...w.querySelectorAll('button,a,input,textarea')]
                            .filter(e => { const b = e.getBoundingClientRect(); return b.width && (b.height < 44 || b.width < 44); }).length;
                            return {open:true, fits: r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1,
                            rect:[Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom)], smallTargets: small,
                            hScroll: document.documentElement.scrollWidth > innerWidth}; }""")
                except Exception as exc:
                    report["modal"][vp["name"]] = {"error": str(exc)}

            report["results"][vp["name"]] = vp_res
            ctx.close()
        browser.close()

    if output_path:
        output_path.parent.mkdir(parents=True, exist_ok=True)
        output_path.write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")

    # Print concise summary
    for vp_name, pages in report["results"].items():
        print(f"\n=== VIEWPORT: {vp_name} ===")
        for pname, m in pages.items():
            if "error" in m:
                print(f"  {pname:16s} ERROR: {m['error']}")
                continue
            ov = m["docOverflowX"]
            st = m["smallTargetsCount"]
            si = len(m["smallInputs"])
            ti = m["textIssuesCount"]
            mi = len(m["mediaIssues"])
            dock = m.get("dockInfo")
            dock_s = f"dock={dock['width']}x{dock['height']}@{dock['top']}..{dock['bottom']} (footerPb={dock.get('footerPaddingBottom')})" if dock else "no-dock"
            print(f"  {pname:16s} overflowX={ov:3d}px | elOver={m['overflowingCount']:2d} | tap<44={st:2d} | inp<16={si} | txt={ti:2d} | media={mi} | {dock_s}")
    if report["modal"]:
        print("\n=== MODAL DUAL-CARD MOBILE ===")
        for vp_name, mm in report["modal"].items():
            print(f"  {vp_name}: {json.dumps(mm, ensure_ascii=False)}")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--url", default="http://127.0.0.1:4173")
    ap.add_argument("--out", default="")
    args = ap.parse_args()
    out = Path(args.out) if args.out else None
    run_audit(args.url, out)
