import logging
import math
from typing import Any, ClassVar

logger = logging.getLogger(__name__)


class RankingEngine:
    """Combines ML scores, rule-based eligibility, and business priority into final ranking."""

    PRIORITY: ClassVar[dict[str, int]] = {
        "credit_card": 3,
        "personal_loan": 2,
        "term_deposit": 1,
    }

    def rank(self, opportunities: list[dict[str, Any]]) -> list[dict[str, Any]]:
        eligible: list[dict[str, Any]] = []
        for item in opportunities:
            score = item.get("score", 0.0)
            try:
                valid_score = score is not None and math.isfinite(score)
            except (OverflowError, TypeError, ValueError):
                valid_score = False

            if not valid_score:
                logger.warning(
                    "Dropping opportunity with invalid score: %s",
                    item.get("product", "<unknown>"),
                )
                continue
            eligible.append(item)

        def ranking_key(item: dict[str, Any]) -> tuple[Any, int, str]:
            product = str(item.get("product", ""))
            return (
                -item.get("score", 0.0),
                -self.PRIORITY.get(product, 0),
                product,
            )

        eligible.sort(key=ranking_key)
        return eligible
