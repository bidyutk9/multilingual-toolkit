#!/usr/bin/env python3
"""
Export Assamese vocabulary from an XOBDO SQLite database.

Usage:
    python export_assamese_words.py xobdo.sqlite data/assamese-words.json

The output is a UTF-8 JSON array of Assamese words suitable for autocomplete.
"""
import json
import sqlite3
import sys
from pathlib import Path

def main():
    if len(sys.argv) != 3:
        print("Usage: python export_assamese_words.py INPUT.sqlite OUTPUT.json")
        raise SystemExit(1)

    database_path = Path(sys.argv[1])
    output_path = Path(sys.argv[2])

    if not database_path.is_file():
        raise SystemExit(f"Database not found: {database_path}")

    connection = sqlite3.connect(f"file:{database_path.resolve()}?mode=ro", uri=True)
    try:
        rows = connection.execute("""
            SELECT DISTINCT Wrd
            FROM T_Word
            WHERE langCode = 'AS'
              AND Wrd IS NOT NULL
              AND TRIM(Wrd) <> ''
            ORDER BY Wrd COLLATE NOCASE
        """).fetchall()
    finally:
        connection.close()

    words = [row[0] for row in rows]
    output_path.parent.mkdir(parents=True, exist_ok=True)
    with output_path.open("w", encoding="utf-8") as file:
        json.dump(words, file, ensure_ascii=False, indent=2)

    print(f"Exported {len(words):,} Assamese words to {output_path}")

if __name__ == "__main__":
    main()
