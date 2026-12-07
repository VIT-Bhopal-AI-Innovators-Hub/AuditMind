<h1 align="center">
    AuditMind: An AI-Driven Cross-Sell Recommendation System for Intelligent Banking
</h1>

[![Contributions: club members only](https://img.shields.io/badge/contributions-club%20members%20only-blue.svg)](CONTRIBUTING.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A hybrid recommendation system for Relationship Managers (RMs) in banking, combining rule-based eligibility, ML scoring, and an explanation layer. For each customer it ranks product opportunities (credit card, term deposit, personal loan), says **why**, and suggests how the RM should pitch.

> **Status: early scaffold.** Contracts and structure are in place; most logic is stubbed. Work is tracked in GitHub issues (labels: `frontend`, `backend`, `ml`, `good first issue`).

## Architecture

```mermaid
flowchart LR
    UI["Next.js dashboard"] --> API["Spring Boot API"]
    API --> DB[("PostgreSQL")]
    API --> ML["Python ML service (FastAPI)"]
    ML --> FE["Features + eligibility rules"]
    FE --> M["CatBoost scoring"]
    M --> R["Ranking + reason codes"]
    R --> L["Explanation (template / LLM)"]
```

| Component | Dir | Stack | Owns |
| --- | --- | --- | --- |
| Frontend | `frontend/` | Next.js, TypeScript, Tailwind | RM dashboard |
| Backend | `backend/` | Spring Boot, Java 21, Postgres, Flyway | Public API, customers, recommendation and feedback lifecycle |
| ML service | `ml/` | Python, FastAPI, CatBoost, pandas | Feature engineering, scoring, ranking (stateless) |
| LLM layer | `llm/` | Python, Groq / Hugging Face | Wording explanations from model reason codes |
| Data | `data/` | Synthetic generator + Kaggle samples | See [synthetic data spec](docs/READMEs/synthetic_data_spec.md) |

## Quickstart

Only the ML service is runnable today.

```bash
git clone https://github.com/VIT-Bhopal-AI-Innovators-Hub/AuditMind.git
cd AuditMind
cp .env.example .env

python -m venv .venv
source .venv/bin/activate          # Windows: .venv\Scripts\activate
pip install -r ml/requirements-dev.txt

PYTHONPATH=. pytest                # run tests
PYTHONPATH=. uvicorn ml.service.main:app --reload --port 8001
```

Windows PowerShell: `$env:PYTHONPATH="."` instead of the inline variable.

Docker (Postgres + ML service): `docker compose up --build`

## Documentation

- [Architecture](docs/READMEs/architecture.md)
- [System Flow](docs/READMEs/system_flow.md)
- [API Reference](docs/READMEs/api_reference.md)
- [Synthetic Data Spec](docs/READMEs/synthetic_data_spec.md)
- [Glossary](docs/READMEs/glossary.md)
- [Roadmap](docs/READMEs/roadmap.md)
- [Data Setup](data/README.md)

## Contributing

This is an internal project of the AI Innovators Hub at VIT Bhopal, and we do not accept contributions from outside the club. Members should read [CONTRIBUTING.md](CONTRIBUTING.md) before claiming an issue or opening a pull request.
