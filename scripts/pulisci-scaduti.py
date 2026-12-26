#!/usr/bin/env python3
"""Pulizia automatica eventi scaduti di Giroventi (nessuna dipendenza esterna).

Regole prudenti:
- endDate presente e passata (prima di oggi, Europe/Rome) -> rimosso.
- endDate assente ma startDate passata da oltre 90 giorni -> rimosso
  (eventi stagionali senza data di fine dichiarata; 90 giorni di grazia
  evitano di cancellare mercatini/piste ancora aperti).
- Nessuna data, date non valide o eventi futuri/in corso -> MAI rimossi;
  quelli senza date vengono solo segnalati nel log.

Aggiorna "count" (totale) e "updatedAt" in ogni events*.json SOLO se
qualcosa è stato rimosso. Non tocca foto, parcheggi, tema o altri file.
Uso:  python3 scripts/pulisci-scaduti.py [--data AAAA-MM-GG] [--dry-run]
"""
import argparse
import json
import sys
from datetime import date, datetime, timedelta
from pathlib import Path
from zoneinfo import ZoneInfo

GRACE_DAYS_NO_END = 90
ROOT = Path(__file__).resolve().parent.parent


def parse(value):
    try:
        return date.fromisoformat(value) if value else None
    except (TypeError, ValueError):
        return None


def is_expired(event, today):
    end = parse(event.get("endDate"))
    if end is not None:
        return end < today
    start = parse(event.get("startDate"))
    if start is not None:
        return start < today - timedelta(days=GRACE_DAYS_NO_END)
    return False  # nessuna data: mai rimuovere in automatico


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--data", help="data di riferimento AAAA-MM-GG (default: oggi Europe/Rome)")
    ap.add_argument("--dry-run", action="store_true", help="non scrivere i file")
    ap.add_argument("--dir", default=str(ROOT), help="cartella con events*.json")
    args = ap.parse_args()

    today = parse(args.data) if args.data else datetime.now(ZoneInfo("Europe/Rome")).date()
    if today is None:
        sys.exit("Data non valida: usa AAAA-MM-GG")
    folder = Path(args.dir)
    files = sorted(folder.glob("events*.json"))
    if not files:
        sys.exit(f"Nessun events*.json in {folder}")

    payloads, removed, kept, undated = {}, [], 0, 0
    for path in files:
        data = json.loads(path.read_text(encoding="utf-8"))
        events = data.get("events", []) if isinstance(data, dict) else data
        survivors = []
        for event in events:
            if not event.get("startDate") and not event.get("endDate"):
                undated += 1
            if is_expired(event, today):
                removed.append((event.get("city"), event.get("title"),
                                event.get("startDate"), event.get("endDate")))
            else:
                survivors.append(event)
        kept += len(survivors)
        payloads[path] = (data, survivors)

    print(f"Data riferimento: {today} | rimossi: {len(removed)} | restanti: {kept} "
          f"| senza date (mai rimossi, da controllare a mano): {undated}")
    for city, title, start, end in removed:
        print(f"  - [{city}] {title} ({start} -> {end})")

    if not removed:
        print("Nessuna modifica: file intatti.")
        return
    if args.dry_run:
        print("Dry-run: nessuna scrittura.")
        return
    for path, (data, survivors) in payloads.items():
        if isinstance(data, dict):
            data["events"] = survivors
            data["count"] = kept
            data["updatedAt"] = today.isoformat()
            out = data
        else:
            out = survivors
        path.write_text(json.dumps(out, ensure_ascii=False, sort_keys=True,
                                   separators=(",", ":")), encoding="utf-8")
    print(f"Aggiornati {len(files)} file: count={kept}, updatedAt={today}")


if __name__ == "__main__":
    main()
