#!/bin/sh
# Full rebuild of both sites from the captures (run from the repo root).
set -e
# RULE 0 (CLAUDE.md, owner 2026-12-16): the site is a COPY of https://imkatconstruction.com, not a redesign.
# The steps marked "REDESIGN, off" replaced live sections with new designs; they stay off. Do not turn them back on.
# Steps marked "F6" redesign the menus; they stay on until session F brings the original menus back (they and
# public/wp/js/app.js depend on each other), then they go off too. Everything else only fixes links, counts and leftovers.
T=/home/claude/tools
python3 -I tools/build_wp.py $T/reno/site/design.json . $T/reno/site/extra.json reno
python3 tools/insert_scripts.py $T/reno/site/scripts.json . reno
python3 -I tools/build_wp.py $T/design.json . $T/extra.json
python3 tools/fix_adu_count.py .
python3 tools/remove_sections.py .
python3 tools/insert_scripts.py $T/scripts.json .
# REDESIGN, off: reviews wall instead of the live reviews section
# python3 tools/build_reviews.py .
# REDESIGN, off: swaps in redesigned home intro, open house, interior, finance, reviews
# python3 tools/apply_overrides.py .
python3 tools/clean_mega.py .   # F6: menu redesign, off once the original menus are back
python3 tools/clean_mobile_menu.py .   # F6: menu redesign, off once the original menus are back
python3 tools/clean_calc.py .
# REDESIGN, off: Contact page redesigned
# python3 tools/clean_contact.py .
# REDESIGN, off: event pages redesigned (HANDOFF F4)
# python3 tools/clean_event.py .
# REDESIGN, off: FAQ sections redesigned on every page
# python3 tools/clean_faq.py .
# REDESIGN, off: "Areas We Serve" redesigned as a search grid
# python3 tools/clean_areas.py .
python3 tools/menu_links.py .
python3 tools/clean_cities.py .
python3 tools/build_cards.py .
python3 tools/feature_projects.py .
# REDESIGN, off: page bodies swapped for redesigned templates
# python3 tools/apply_custom_pages.py .
# REDESIGN, off: city pages redesigned (HANDOFF F3)
# python3 tools/build_cities.py .
