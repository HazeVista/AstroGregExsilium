#!/usr/bin/env python3

# Requires ftb_snbt_lib
# pip install ftb-snbt-lib

import json
import re
import os
import sys
import ftb_snbt_lib as snbt
from pathlib import Path

if len(sys.argv) == 1:
    language = input("Language:\n>> ")
else:
    language = sys.argv[1]

DIR: Path = Path(__file__).resolve().parent.parent.parent
QUESTS: Path = DIR / "config/ftbquests/quests/chapters"
LANG_PATH: Path = DIR / "kubejs/assets/questbook/lang"

with open(LANG_PATH / f"{language}.json", "r", encoding="utf-8") as file:
    lang: dict[str, str] = json.loads(file.read())

def load(chapter_name: str) -> tuple[str, snbt.Compound]:
    key_start: str = "questbook." + chapter_name + "."

    titles: dict[str, str] = {}
    descriptions: dict[str, str] = {}
    subtitles: dict[str, str] = {}

    with open(QUESTS / (chapter_name + ".snbt"), "r", encoding = "utf-8") as file:
        nbt = snbt.load(file)
    chapter_id = nbt["id"]

    # set chapter title
    chapter_title: snbt.String = nbt["title"]
    if chapter_title.startswith("{") and chapter_title.endswith("}"):
        chapter_title = lang[chapter_title[1:-1]]
    nbt["title"] = snbt.String("{" + key_start + "title}")

    for quest in nbt["quests"]:
        quest: snbt.Compound
        quest_id = quest["id"]

        # titles
        title: snbt.String = quest.get("title")
        if title is not None:
            if title.startswith("{") and title.endswith("}"):
                title = lang[title[1:-1]]
            # generate title key in the form of questbook.[chapter].[quest_name_snake_case].title
            title_key = key_start + quest_id + ".title"
            # add to the temporary dictionary
            titles[title_key] = title 
            # replace the key in the snbt object
            quest["title"] = snbt.String("{" + title_key + "}")

        # subtitles
        subtitle: snbt.String = quest.get("subtitle")
        if subtitle is not None:
            if subtitle.startswith("{") and subtitle.endswith("}"):
                subtitle = lang[subtitle[1:-1]]
            # generate subtitle key in the form of questbook.[chapter].[quest_name_snake_case].subtitle
            subtitle_key = key_start + quest_id + ".subtitle"
            # add to the temporary dictionary
            subtitles[subtitle_key] = subtitle
            # replace key in the snbt object
            quest["subtitle"] = snbt.String("{" + subtitle_key + "}")

        # descriptions
        description: snbt.List = quest.get("description")
        if description is not None:
            for i, line in enumerate(description):
                line: snbt.String
                if not line:
                    continue
                if line.startswith("{") and line.endswith("}"):
                    line = lang[line[1:-1]]
                # generate description key in the form of questbook.[chapter].[quest_name_snake_case].description.[index]
                description_key = key_start + quest_id + ".description." + str(i)
                # add to the temporary dictionary
                descriptions[description_key] = line
                # replace the key in the snbt object
                quest["description"][i] = snbt.String("{" + description_key + "}")

    output: dict = {f"_chapter {chapter_name}": "", key_start + "title": chapter_title}
    if titles:
        output[f"_titles_{chapter_id}"] = ""
        output.update(titles)
    if subtitles:
        output[f"_subtitles_{chapter_id}"] = ""
        output.update(subtitles)
    if descriptions:
        output[f"_descriptions_{chapter_id}"] = ""
        output.update(descriptions)
    
    return output, nbt

if __name__ == "__main__":
    chapters: list[str] = [f for f in os.listdir(QUESTS) if f.endswith(".snbt")]
    final: dict[str, str] = {}

    # chapter groups
    with open(QUESTS / "../chapter_groups.snbt", "r", encoding="utf-8") as file:
        nbt: snbt.Compound = snbt.load(file)
    for group in nbt["chapter_groups"]:
        group_title: snbt.String = group["title"]
        if group_title.startswith("{") and group_title.endswith("}"):
            group_title = lang[group_title[1:-1]]
        group_key = "questbook.group." + re.sub(r'[^a-zA-Z0-9_]', '', group_title.lower().replace(" ", "_")) + ".title"
        group["title"] = snbt.String("{" + group_key + "}")
        final[group_key] = group_title
    with open(QUESTS / "../chapter_groups.snbt", "w", encoding="utf-8") as file:
        snbt.dump(nbt, file)

    # chapters
    for chapter in chapters:
        print(chapter)
        keys, nbt = load(chapter[:-5])
        final.update(keys)
        with open(QUESTS / chapter, "w", encoding="utf-8") as file:
            snbt.dump(nbt, file)
    with open(LANG_PATH / f"{language}.json", "w", encoding="utf-8") as file:
        json.dump(final, file, indent=4)
    print("done")
    