#!/bin/sh
# Full rebuild of both sites from the captures (run from the repo root).
set -e
T=/home/claude/tools
python3 -I tools/build_wp.py $T/reno/site/design.json . $T/reno/site/extra.json reno
python3 tools/insert_scripts.py $T/reno/site/scripts.json . reno
python3 -I tools/build_wp.py $T/design.json . $T/extra.json
python3 tools/fix_adu_count.py .
python3 tools/remove_sections.py .
python3 tools/insert_scripts.py $T/scripts.json .
python3 tools/build_reviews.py .
python3 tools/apply_overrides.py .
python3 tools/clean_mega.py .
python3 tools/clean_mobile_menu.py .
python3 tools/clean_calc.py .
python3 tools/clean_contact.py .
python3 tools/clean_event.py .
python3 tools/clean_faq.py .
python3 tools/clean_areas.py .
python3 tools/menu_links.py .
python3 tools/clean_cities.py .
python3 tools/build_cards.py .
python3 tools/feature_projects.py .
python3 tools/apply_custom_pages.py .
python3 tools/build_cities.py .
