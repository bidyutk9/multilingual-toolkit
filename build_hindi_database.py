
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent

SOURCE = ROOT / "hi.translit.sampled.train.tsv"
OUTPUT = ROOT / "data" / "hindi-words.json"

def main():
    if not SOURCE.exists():
        print("ERROR: Hindi TSV file not found.")
        return

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    entries = {}

    # Preserve the existing Hindi starter words.
    if OUTPUT.exists():
        with OUTPUT.open("r", encoding="utf-8") as file:
            old_words = json.load(file)

        for item in old_words:
            roman = item.get("roman", "").strip().lower()
            word = unicodedata.normalize(
                "NFC", item.get("word", "").strip()
            )

            if roman and word:
                entries[(roman, word)] = 0

    imported = 0

    with SOURCE.open("r", encoding="utf-8") as file:
        for line in file:
            columns = line.rstrip("\r\n").split("\t")

            if len(columns) != 3:
                continue

            word, roman, count = columns

            word = unicodedata.normalize("NFC", word.strip())
            roman = roman.strip().lower()

            if not re.fullmatch(r"[\u0900-\u097F]+", word):
                continue

            if not re.fullmatch(r"[a-z]+", roman):
                continue

            try:
                frequency = int(count)
            except ValueError:
                frequency = 0

            key = (roman, word)

            if key not in entries:
                imported += 1

            entries[key] = max(entries.get(key, 0), frequency)

    # Rank spellings by attestation count.
    sorted_entries = sorted(
        entries.items(),
        key=lambda item: (
            item[0][0],
            -item[1],
            item[0][1]
        )
    )

    result = [
        {"roman": roman, "word": word}
        for (roman, word), frequency in sorted_entries
    ]

    with OUTPUT.open("w", encoding="utf-8") as file:
        json.dump(result, file, ensure_ascii=False, indent=2)

    print("Hindi database created successfully!")
    print("Total entries:", len(result))
    print("New entries imported:", imported)
    print("Output:", OUTPUT)

if __name__ == "__main__":
    main()
