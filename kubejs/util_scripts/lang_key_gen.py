# CONFIG #
PACK_NAME = "astrogreg"
CHAPTER_NAME = "ulv.progression"
CHAPTER_FILE_NAME = "questbookastrogregulv_progressiontitle" # omit .snbt
##########
# Requires ftb_snbt_lib
# pip install ftb-snbt-lib

import json
import re
import ftb_snbt_lib as snbt
from pathlib import Path
QUESTS: Path = Path(__file__).resolve().parent.parent.parent / "config/ftbquests/quests/chapters"

def load(pack_name: str, chapter_name: str, chapter_file_name: str) -> tuple[dict[str, str], snbt.Compound]:
    key_start: str = "questbook." + pack_name + "." + chapter_name + "."

    titles: dict[str, str] = {}
    descriptions: dict[str, str] = {}
    with open(QUESTS / (chapter_file_name + ".snbt"), "r", encoding = "utf-8") as file:
        nbt = snbt.load(file)
        for quest in nbt["quests"]:
            quest: snbt.Compound
            title: snbt.String = quest.get("title")
            if (title is not None) and not (title.startswith("{") and title.endswith("}")):
                # generate title key in the form of questbook.[packname].[chapter].[quest_name_snake_case].title
                title_key = key_start + re.sub(r'[^a-zA-Z0-9_]', '', title.lower().replace(" ", "_")) + ".title"
                # add to the temporary dictionary
                titles[title_key] = title 
                # replace the key in the snbt object
                quest["title"] = snbt.String("{" + title_key + "}")

            if title is None:
                title = quest["tasks"][0]["item"].split(":")[1]
            title = re.sub(r'[^a-zA-Z0-9_]', '', title.lower().replace(" ", "_"))

            description: snbt.List = quest.get("description")
            if (description is not None):
                for i, line in enumerate(description):
                    line: snbt.String
                    if not line:
                        continue
                    if line.startswith("{") and line.endswith("}"):
                        continue
                    # generate description key in the form of questbook.[packname].[chapter].[quest_name_snake_case].description.[index]
                    description_key = key_start + title + ".description." + str(i)
                    # add to the temporary dictionary
                    descriptions[description_key] = line
                    # replace the key in the snbt object
                    quest["description"][i] = snbt.String("{" + description_key + "}")
        return titles | descriptions, nbt

if __name__ == "__main__":
    keys, nbt = load(PACK_NAME, CHAPTER_NAME, CHAPTER_FILE_NAME)
    with open("keys.json", "w", encoding="utf-8") as file:
        json.dump(keys, file, indent=4)
    with open("new_quests.snbt", "w", encoding="utf-8") as file:
        snbt.dump(nbt, file)