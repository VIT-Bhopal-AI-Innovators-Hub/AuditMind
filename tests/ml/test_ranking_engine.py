import logging
import math

from ml.ranking.ranking_engine import RankingEngine


def test_ranking_engine_sorts_descending() -> None:
    ranked = RankingEngine().rank(
        [{"product": "a", "score": 0.2}, {"product": "b", "score": 0.8}]
    )
    assert [item["product"] for item in ranked] == ["b", "a"]


def test_ties_use_business_priority_then_product_name() -> None:
    ranked = RankingEngine().rank(
        [
            {"product": "term_deposit", "score": 0.5},
            {"product": "zebra", "score": 0.5},
            {"product": "personal_loan", "score": 0.5},
            {"product": "credit_card", "score": 0.5},
            {"product": "alpha", "score": 0.5},
        ]
    )
    assert [item["product"] for item in ranked] == [
        "credit_card",
        "personal_loan",
        "term_deposit",
        "alpha",
        "zebra",
    ]


def test_identical_ranking_keys_preserve_input_order() -> None:
    first = {"product": "credit_card", "score": 0.5, "reason_codes": ["first"]}
    second = {"product": "credit_card", "score": 0.5, "reason_codes": ["second"]}

    ranked = RankingEngine().rank([first, second])

    assert ranked == [first, second]


def test_invalid_scores_are_dropped_and_warned(caplog) -> None:
    with caplog.at_level(logging.WARNING):
        ranked = RankingEngine().rank(
            [
                {"product": "valid", "score": 0.7},
                {"product": "none", "score": None},
                {"product": "nan", "score": math.nan},
                {"product": "positive_infinity", "score": math.inf},
                {"product": "negative_infinity", "score": -math.inf},
                {"product": "nonnumeric", "score": "unknown"},
            ]
        )

    assert [item["product"] for item in ranked] == ["valid"]
    assert "none" in caplog.text
    assert "nan" in caplog.text
    assert "positive_infinity" in caplog.text
    assert "negative_infinity" in caplog.text
    assert "nonnumeric" in caplog.text


def test_missing_score_defaults_to_zero() -> None:
    ranked = RankingEngine().rank(
        [{"product": "missing"}, {"product": "negative", "score": -0.1}]
    )
    assert [item["product"] for item in ranked] == ["missing", "negative"]


def test_empty_list_returns_empty_list() -> None:
    assert RankingEngine().rank([]) == []


def test_rank_does_not_mutate_input_list_or_items() -> None:
    opportunities = [{"product": "a", "score": 0.2}, {"product": "b", "score": 0.8}]
    original = [item.copy() for item in opportunities]

    ranked = RankingEngine().rank(opportunities)

    assert ranked == [opportunities[1], opportunities[0]]
    assert opportunities == original
