#!/usr/bin/env python3
"""Compila a ontologia RAG dos 12 serviços (inspirada em NVIDIA Auto Ontology) para functions/data/services-rag.json."""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from build_services import SERVICES  # noqa: E402

# Ontologia de negócio: termos naturais do cliente (sinônimos), relações de cross-sell e boundaries.
ONTOLOGY_MAP = {
    "servico-sites-landing-pages.html": {
        "synonyms": ["site", "landing page", "pagina de vendas", "institucional", "portfolio", "conversao", "cloudflare pages", "velocidade", "lcp"],
        "related": ["servico-seo-aeo-geo-gmb.html", "servico-agentes-ia.html", "servico-trafego-pago-ads-marketplaces.html"],
        "boundaries": "Não divulgar preço fechado nem prazo fixo sem briefing; explicar que o valor depende do escopo e integrações.",
    },
    "servico-lojas-virtuais.html": {
        "synonyms": ["loja virtual", "ecommerce", "e-commerce", "vender online", "checkout", "pix", "frete", "carrinho", "catalogo"],
        "related": ["servico-automacao-erp-crm-nfe.html", "servico-trafego-pago-ads-marketplaces.html", "servico-seo-aeo-geo-gmb.html"],
        "boundaries": "Não prometer taxas de gateway ou aprovação de crédito; focar na arquitetura do checkout e integração ERP/NF-e.",
    },
    "servico-ui-ux-design-systems.html": {
        "synonyms": ["ui", "ux", "design system", "figma", "prototipo", "interface", "usabilidade", "redesign", "identidade visual"],
        "related": ["servico-sites-landing-pages.html", "servico-sistemas-full-stack-saas.html"],
        "boundaries": "Não garantir métricas de conversão fixas sem histórico; explicar entrega de tokens, componentes e protótipos.",
    },
    "servico-sistemas-full-stack-saas.html": {
        "synonyms": ["sistema", "saas", "plataforma", "painel", "dashboard", "web app", "portal", "multi-tenant", "react", "typescript"],
        "related": ["servico-apis-cloud-edge.html", "servico-ui-ux-design-systems.html", "servico-busca-dados-inteligentes.html"],
        "boundaries": "Não estimar cronograma fechado de meses sem levantamento funcional; sugerir MVP + etapas.",
    },
    "servico-automacao-erp-crm-nfe.html": {
        "synonyms": ["erp", "crm", "nfe", "nf-e", "nota fiscal", "bling", "tiny", "omie", "rd station", "pipedrive", "integracao", "estoque"],
        "related": ["servico-lojas-virtuais.html", "servico-hiper-automacao.html", "servico-apis-cloud-edge.html"],
        "boundaries": "Não prometer compatibilidade com ERPs fechados sem API antes de validar a documentação do ERP do cliente.",
    },
    "servico-apis-cloud-edge.html": {
        "synonyms": ["api", "cloud", "edge", "cloudflare workers", "webhook", "backend", "microservico", "serverless", "latencia"],
        "related": ["servico-sistemas-full-stack-saas.html", "servico-automacao-erp-crm-nfe.html"],
        "boundaries": "Não expor detalhes internos de infraestrutura de terceiros; focar em edge computing, webhooks e APIs seguras.",
    },
    "servico-agentes-ia.html": {
        "synonyms": ["agente", "agentes de ia", "chatbot", "bot", "whatsapp ia", "atendimento automatico", "rag", "llm", "qualificacao de leads", "ia"],
        "related": ["servico-hiper-automacao.html", "servico-busca-dados-inteligentes.html", "servico-automacao-erp-crm-nfe.html"],
        "boundaries": "Explicar que o próprio chat em 'Testar Agentes' é uma demonstração ao vivo com RAG e anti-jailbreak.",
    },
    "servico-hiper-automacao.html": {
        "synonyms": ["hiper automacao", "hiperautomacao", "workflow", "rpa", "n8n", "processo manual", "planilha", "orquestracao", "automacao"],
        "related": ["servico-agentes-ia.html", "servico-automacao-erp-crm-nfe.html"],
        "boundaries": "Não prometer eliminação de 100% da equipe; focar em eliminar gargalos manuais e erros repetitivos.",
    },
    "servico-busca-dados-inteligentes.html": {
        "synonyms": ["busca", "qdrant", "vetorial", "semantica", "dados", "knowledge graph", "rag", "base de conhecimento", "embeddings"],
        "related": ["servico-agentes-ia.html", "servico-sistemas-full-stack-saas.html"],
        "boundaries": "Não prometer recuperação mágica de dados corrompidos; explicar indexação semântica, chunks e precisão.",
    },
    "servico-seo-aeo-geo-gmb.html": {
        "synonyms": ["seo", "aeo", "geo", "gmb", "google meu negocio", "google maps", "ranqueamento", "organico", "json-ld", "chatgpt", "perplexity"],
        "related": ["servico-sites-landing-pages.html", "servico-conteudo-redes-sociais.html"],
        "boundaries": "Não garantir posição #1 no Google; focar em SEO técnico, JSON-LD, AEO/GEO e otimização contínua.",
    },
    "servico-conteudo-redes-sociais.html": {
        "synonyms": ["conteudo", "redes sociais", "social media", "instagram", "carrossel", "reels", "video", "copy", "editorial"],
        "related": ["servico-trafego-pago-ads-marketplaces.html", "servico-seo-aeo-geo-gmb.html"],
        "boundaries": "Não prometer número fixo de seguidores virais; focar em consistência, criativos e alinhamento com funil.",
    },
    "servico-trafego-pago-ads-marketplaces.html": {
        "synonyms": ["trafego pago", "ads", "google ads", "meta ads", "facebook ads", "tiktok shop", "mercado livre", "shopee", "amazon", "roas", "capi"],
        "related": ["servico-sites-landing-pages.html", "servico-lojas-virtuais.html", "servico-conteudo-redes-sociais.html"],
        "boundaries": "Não garantir ROAS específico sem auditoria de verba, margem e histórico da conta.",
    },
}


def main() -> None:
    nodes = []
    for svc in SERVICES:
        slug = svc["slug"]
        onto = ONTOLOGY_MAP.get(slug, {"synonyms": [], "related": [], "boundaries": ""})
        nodes.append(
            {
                "id": slug.replace(".html", ""),
                "slug": slug,
                "url": f"./{slug}",
                "name": svc["name"],
                "pillar": svc["pillar"],
                "short_desc": svc["short_desc"],
                "summary": svc["meta_desc"],
                "audience": svc["audience"],
                "deliverables": svc["deliverables"],
                "steps": [{"title": t, "desc": d} for t, d in svc["steps"]],
                "synonyms": onto["synonyms"],
                "related": onto["related"],
                "boundaries": onto["boundaries"],
            }
        )

    out_dir = ROOT / "functions" / "data"
    out_dir.mkdir(parents=True, exist_ok=True)
    out_path = out_dir / "services-rag.json"
    payload = {
        "version": "1.0.0",
        "source": "docs/adr/ADR-0004..0015 + tools/build_services.py",
        "ontology_inspiration": "NVIDIA/auto-ontology (concepts, synonyms, relations, governance boundaries)",
        "brand": {
            "owner": "Jeferson Amorim",
            "site": "https://jeffryamorim.pages.dev",
            "whatsapp": "5527999652302",
        },
        "services": nodes,
    }
    out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Generated {out_path.relative_to(ROOT)} with {len(nodes)} ontology service nodes.")


if __name__ == "__main__":
    main()
