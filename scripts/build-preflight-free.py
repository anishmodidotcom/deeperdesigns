"""Build the Preflight Free files (v48).

Takes Layer 1 of each of the five protocols, verbatim, from the package
(preflight-audit-suite zip, extracted to a folder passed as argv[1]) and
writes six paste-and-run Markdown files to public/preflight-free/<key>/:
one per protocol and one bundle with all five. Re-run after every package
refresh, so the free layer stays in step with the paid edition.

    python3 scripts/build-preflight-free.py /path/to/extracted/pf
"""

import re
import sys
from pathlib import Path

SRC = Path(sys.argv[1])
OUT = Path(__file__).resolve().parent.parent / "public" / "preflight-free" / "4af0f223d0"
FULL = "https://www.deeperdesigns.in/preflight"

# slug, file, name, counted figures for the full protocol (canon, Sept 2026 edition)
PROTOCOLS = [
    ("security-hardening", "01-security-hardening.md", "Security Hardening",
     "9 layers plus 2 conditional layers, 201 checks and 6 launch blockers"),
    ("signature", "02-signature-craft.md", "Signature", "5 layers and 117 checks"),
    ("hallmark", "03-hallmark-brand.md", "Hallmark", "5 layers and 100 checks"),
    ("journey", "04-journey-ux.md", "Journey",
     "4 layers plus 6 sub-domains, 133 checks and 5 hard gates"),
    ("resilience-operations", "05-resilience-operations.md", "Resilience and Operations",
     "7 layers, 119 checks and 6 launch blockers"),
]


def sections(text):
    """Split on level-2 and level-3 headings; keep each heading with its body."""
    parts = re.split(r"(?m)^(?=#{2,3} )", text)
    return parts


def pick(text, starts):
    out = []
    for part in sections(text):
        head = part.splitlines()[0] if part.strip() else ""
        if any(head.startswith(s) for s in starts):
            out.append(part.rstrip().rstrip("-").rstrip() + "\n")
    return out


SAMPLE_RULES = """## THIS SAMPLE: LAYER 1 ONLY

Audit Layer 1, below, and nothing else. Score it from 0 to 10. A check you could not run is UNVERIFIED, never a pass.
"""

SAMPLE_OUTPUT = """## OUTPUT FORMAT FOR THIS SAMPLE

1. Layer 1 score, 0 to 10, with a short justification that cites specific evidence: file paths, routes, probe results.
2. Gap list: every finding with its severity (Blocker, High, Medium, Low), where it is, the concrete fix and the effort.
3. Unverified list: everything you could not inspect, stated plainly.

This sample gives no overall verdict. The full protocol scores every layer and its gates.
"""


def build(slug, fname, name, counts):
    text = (SRC / "protocols" / fname).read_text()
    role = pick(text, ["## ROLE"])
    inputs = pick(text, ["## INPUTS YOU WILL BE GIVEN"])
    extra = pick(text, ["## THE ANTI-FABRICATION RULE"])
    layer1 = pick(text, ["### LAYER 1:"])
    conduct = pick(text, ["## CONDUCT RULES"])
    assert role and inputs and layer1 and conduct, (slug, len(role), len(inputs), len(layer1), len(conduct))
    title = layer1[0].splitlines()[0].replace("### ", "").strip()
    body = "\n".join(role + inputs + extra + [SAMPLE_RULES] + layer1 + [SAMPLE_OUTPUT] + conduct)
    return title, body


def nice(title):
    # "LAYER 1: ROBUSTNESS (35%, with floor)" -> "Layer 1: Robustness"
    t = re.sub(r"\s*\(.*\)$", "", title)
    return t.title().replace(" And ", " and ")


def head(name, counts, title):
    return (
        f"## {name} protocol, {nice(title)}\n\n"
        f"The full {name} protocol has {counts}.\n\n"
        "Paste everything from the next line to the end of this protocol into your coding agent "
        "(Claude Code, Cursor agent mode, Codex or similar), give it the inputs it asks for, and point it "
        "at your live product. It returns a score for this layer and a gap list.\n\n---\n\n"
    )


INTRO = (
    "# Preflight Free{suffix}\n\n"
    "From Preflight, the launch audit suite for AI-built products, by Deeper Designs. September 2026 edition.\n\n"
    "{what} Full access to all five protocols, every layer and gate, the operator guide, the checklists and "
    "twelve months of refreshes: " + FULL + "\n\n"
    "Passing a layer is an evidenced floor, not a guarantee. It shows what was tested and did not reproduce on "
    "audit day.\n\n"
)

OUT.mkdir(parents=True, exist_ok=True)
bundle = []
for slug, fname, name, counts in PROTOCOLS:
    title, body = build(slug, fname, name, counts)
    one = INTRO.format(suffix=f": {name}, Layer 1", what=f"This is Layer 1 of the {name} protocol, free.") \
        + head(name, counts, title) + body
    (OUT / f"preflight-free-{slug}.md").write_text(one)
    bundle.append(head(name, counts, title) + body)
    print(slug, title, len(one))
all5 = INTRO.format(suffix=": Layer 1 of all five protocols",
                    what="This is Layer 1 of each of the five protocols, free, one after another.") \
    + "\n\n".join(bundle)
(OUT / "preflight-free-all-five.md").write_text(all5)
print("bundle", len(all5))
