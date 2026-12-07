# Glossary of Banking and ML Terms

Alphabetical reference of banking and machine learning terms used across AuditMind.

| Term | Definition | Where it appears in this repo |
| --- | --- | --- |
| **Calibration** | Adjusting a model's predicted probabilities so that a 70% prediction corresponds to roughly 70 out of 100 real-world occurrences. | `ml/models/catboost_model.py`, `docs/READMEs/roadmap.md` |
| **CatBoost** | A machine learning library that trains ensembles of decision trees on tabular customer and transaction data. | `ml/models/catboost_model.py`, `ml/requirements.txt` |
| **Credit card limit** | The maximum total amount a customer is allowed to borrow on a credit card at any given time. | `docs/READMEs/synthetic_data_spec.md`, `ml/agents/opportunity_detection_agent.py` |
| **Cross-sell** | Offering an additional financial product (such as a credit card or loan) to a customer who already holds at least one product with the bank. | `README.md`, `docs/READMEs/architecture.md` |
| **Debt-to-income** | The share of a customer's monthly or annual income that goes toward paying existing loans and credit obligations. | `ml/agents/financial_capability_agent.py`, `docs/READMEs/api_reference.md` |
| **Eligibility** | Whether a customer meets the bank's mandatory policy rules (such as minimum age, income, or not already holding the product) to be offered a product. | `ml/agents/opportunity_detection_agent.py`, `docs/READMEs/synthetic_data_spec.md` |
| **EMI** | Equated Monthly Installment — a fixed payment a borrower makes every month to pay off a loan over an agreed period. | `ml/agents/financial_capability_agent.py`, `docs/READMEs/synthetic_data_spec.md` |
| **Feature engineering** | Transforming raw customer profiles and transaction logs into numeric summary signals (such as monthly spend or travel share) that a model can learn from. | `ml/feature_engineering/`, `docs/READMEs/architecture.md` |
| **Leakage** | Accidentally including information during model training that would not be available at prediction time (such as data recorded after a product was already bought), which makes test accuracy look artificially high. | `ml/feature_engineering/`, `docs/READMEs/synthetic_data_spec.md` |
| **PR-AUC** | Precision-Recall Area Under the Curve — a single score measuring how well a model finds true positive buyers without flooding Relationship Managers with false alarms, especially when few customers buy. | `ml/models/baselines.py`, `docs/READMEs/roadmap.md` |
| **Propensity score** | A number between 0 and 1 estimating how likely a customer is to accept a specific banking product. | `ml/ranking/ranking_engine.py`, `docs/READMEs/api_reference.md` |
| **Reason code** | A short, standardized label (such as `high_travel_spend` or `cash_balance`) explaining the main factor behind a product recommendation. | `llm/templates.py`, `docs/READMEs/api_reference.md` |
| **Relationship Manager (RM)** | A bank advisor who manages customer relationships and pitches suitable financial products to them. | `README.md`, `frontend/README.md`, `docs/READMEs/system_flow.md` |
| **ROC-AUC** | Receiver Operating Characteristic Area Under the Curve — a metric measuring how well a model ranks likely buyers above non-buyers across all score thresholds. | `ml/models/baselines.py`, `docs/READMEs/roadmap.md` |
| **SHAP** | SHapley Additive exPlanations — a method that calculates how much each input feature pushed a specific prediction higher or lower. | `ml/models/catboost_model.py`, `ml/agents/opportunity_detection_agent.py` |
| **Synthetic data** | Artificially generated customer and transaction records that mirror realistic banking patterns without exposing real people's private data. | `data/README.md`, `docs/READMEs/synthetic_data_spec.md` |
| **Term deposit** | A savings product where a customer locks away money for a fixed period in exchange for a guaranteed interest rate. | `docs/READMEs/api_reference.md`, `docs/READMEs/synthetic_data_spec.md` |
| **Uptake** | Whether a customer actually accepts or opens a financial product that was offered or recommended to them. | `docs/READMEs/synthetic_data_spec.md`, `docs/READMEs/api_reference.md` |
