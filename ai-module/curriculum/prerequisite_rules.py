from typing import Optional


# ============================================================
# PREREQUISITE RULE
# ============================================================

class PrerequisiteRule:

    def __init__(
        self,
        topic: str,
        subtopic: str,
        prerequisite_grade: int,
        prerequisite_topic: str,
        prerequisite_subtopic: Optional[str] = None
    ):

        self.topic = topic
        self.subtopic = subtopic

        self.prerequisite_grade = (
            prerequisite_grade
        )

        self.prerequisite_topic = (
            prerequisite_topic
        )

        self.prerequisite_subtopic = (
            prerequisite_subtopic
        )


# ============================================================
# EXAMPLE PREREQUISITES
# ============================================================
#
# Me list eka api Algebra screenshots/content
# analyze karala later exact widihata populate karamu.
#
# Denaata generic empty list ekak witharai.
#


PREREQUISITE_RULES = []


# ============================================================
# FIND PREREQUISITE
# ============================================================

def find_prerequisite(
    topic: str,
    subtopic: str
) -> Optional[PrerequisiteRule]:

    for rule in PREREQUISITE_RULES:

        if (
            rule.topic.lower()
            == topic.lower()
            and
            rule.subtopic.lower()
            == subtopic.lower()
        ):

            return rule

    return None


# ============================================================
# GET PREREQUISITE GRADE
# ============================================================

def get_prerequisite_grade(
    topic: str,
    subtopic: str
) -> Optional[int]:

    rule = find_prerequisite(
        topic,
        subtopic
    )

    if rule is None:
        return None

    return rule.prerequisite_grade