#!/usr/bin/env python3
"""Extract published May 2025 OEWS cross-industry hourly wage medians.

Requires Python 3 and openpyxl. Download the state and national ZIPs listed at
https://www.bls.gov/oes/tables.htm, then from the repository root run:
    python scripts/build-trade-wage-data.py /path/oesm25st.zip /path/oesm25nat.zip

Only the 50 states and DC and the United States national estimate are retained.
Input ZIP SHA-256 hashes and source URLs travel with the generated data.
"""
import argparse
import csv
import hashlib
import io
import json
from pathlib import Path
from zipfile import ZipFile

from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parents[1]
CODES = {"47-2111": "electrician", "47-2152": "plumber"}
STATES = set(
    "AK AL AR AZ CA CO CT DC DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO "
    "MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY".split()
)
PERIOD = "May 2025"
STATE_SOURCE = "https://www.bls.gov/oes/special-requests/oesm25st.zip"
NATIONAL_SOURCE = "https://www.bls.gov/oes/special-requests/oesm25nat.zip"


def extract(archive, member, expected, area_type):
    out = {}
    with ZipFile(archive) as zf:
        with zf.open(member) as raw:
            workbook = load_workbook(io.BytesIO(raw.read()), read_only=True, data_only=True)
        values = iter(workbook.active.values)
        columns = next(values)
        for values_row in values:
            row = dict(zip(columns, values_row))
            code, abbr = row["OCC_CODE"], row["PRIM_STATE"]
            if (code not in CODES or abbr not in expected
                    or str(row["AREA_TYPE"]) != area_type
                    or row["I_GROUP"] != "cross-industry"
                    or row["O_GROUP"] != "detailed"):
                continue
            wage = row["H_MEDIAN"]
            if not isinstance(wage, (float, int)) or wage <= 0:
                raise ValueError(f"Suppressed or invalid median: {abbr}, {code}")
            area = out.setdefault(abbr, {"area": row["AREA_TITLE"], "abbr": abbr})
            field = CODES[code]
            if field in area:
                raise ValueError(f"Duplicate estimate: {abbr}, {code}")
            area[field] = float(wage)
        workbook.close()
    if set(out) != expected or any(set(row) != {"area", "abbr", "electrician", "plumber"} for row in out.values()):
        raise ValueError("Missing geography or occupation; do not publish partial data")
    return out


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("state_zip", type=Path)
    parser.add_argument("national_zip", type=Path)
    args = parser.parse_args()
    states = extract(args.state_zip, "oesm25st/state_M2025_dl.xlsx", STATES, "2")
    national = extract(args.national_zip, "oesm25nat/national_M2025_dl.xlsx", {"US"}, "1")["US"]
    national["area"] = "United States"
    rows = sorted(states.values(), key=lambda row: row["area"])
    data = {
        "period": PERIOD,
        "source": "U.S. Bureau of Labor Statistics, Occupational Employment and Wage Statistics",
        "tableUrl": "https://www.bls.gov/oes/tables.htm",
        "methodsUrl": "https://www.bls.gov/oes/methods_25.pdf",
        "stateArchive": {"url": STATE_SOURCE, "sha256": sha256(args.state_zip)},
        "nationalArchive": {"url": NATIONAL_SOURCE, "sha256": sha256(args.national_zip)},
        "national": national,
        "areas": rows,
    }
    (ROOT / "src/content/trade-wages-2025.generated.json").write_text(
        json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
    )
    path = ROOT / "public/downloads/trade-wages-may-2025.csv"
    path.parent.mkdir(parents=True, exist_ok=True)
    with path.open("w", encoding="utf-8", newline="") as stream:
        writer = csv.writer(stream, lineterminator="\n")
        writer.writerow(["Area", "Abbreviation", "Reference period",
                         "Electricians median hourly wage USD (47-2111)",
                         "Plumbers pipefitters steamfitters median hourly wage USD (47-2152)",
                         "BLS source archive"])
        for row in [national, *rows]:
            writer.writerow([row["area"], row["abbr"], PERIOD,
                             f"{row['electrician']:.2f}", f"{row['plumber']:.2f}",
                             NATIONAL_SOURCE if row["abbr"] == "US" else STATE_SOURCE])
    print(f"Generated {len(rows)} state/DC rows plus one national row; {2 * (len(rows) + 1)} published wage medians.")


if __name__ == "__main__":
    main()
