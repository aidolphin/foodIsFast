#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-https://foodisfast.quantumla.workers.dev}"
ADMIN_USER="${ADMIN_USER:-admin}"
ADMIN_PASS="${ADMIN_PASS:-Orico@2026#Admin}"

TOKEN=$(curl -s -X POST "$BASE_URL/api/admin/login" \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"$ADMIN_USER\",\"password\":\"$ADMIN_PASS\"}" \
  | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

if [ -z "$TOKEN" ]; then
  echo "Login failed" >&2
  exit 1
fi

python3 - << 'PYEOF'
import json, subprocess, os

default_foods = [
    ("Steam Momo","Mo:Mo",140),("Jhol Momo","Mo:Mo",170),("Fry Momo","Mo:Mo",170),
    ("Crunchy Momo (8 pcs)","Mo:Mo",200),("Chilly Momo","Mo:Mo",220),
    ("Momo Chowmein Mix","Noodles",150),("Veg Thukpa","Thukpa",120),
    ("Chicken Thukpa (with Sausage)","Thukpa",170),("Momo Mix Thukpa","Thukpa",200),
    ("Chicken Burger","Burger",150),("Veg Cheese Burger (French Fries)","Burger",190),
    ("Chicken Cheese Burger (French Fries)","Burger",250),("Veg Roll","Roll",120),
    ("Chicken Roll","Roll",150),("Egg Roll","Roll",150),
    ("Special Roll (Egg, Chicken)","Roll",200),("Potato Spring","Snacks",70),
    ("Chatpat","Street food",100),("French Fry","Snacks",130),("Peanut Sadheko","Snacks",150),
    ("Sausage (1 pc)","Meet & Chicken Snacks",60),("Sausage (2 pcs)","Meet & Chicken Snacks",100),
    ("Corn Dog","Snacks",150),("Cheese Corn Dog","Snacks",180),
    ("Chicken Wings (1 pc)","Meet & Chicken Snacks",130),("Leg Piece (1 pc)","Meet & Chicken Snacks",130),
    ("Chicken Chilly","Meet & Chicken Snacks",380),("Chicken Chatpat","Street food",170),
    ("Dew","Cold Drinks & Lassi",75),("Slice","Cold Drinks & Lassi",75),
    ("Pepsi","Cold Drinks & Lassi",75),("Plain Lassi","Cold Drinks & Lassi",110),
    ("Banana Lassi","Cold Drinks & Lassi",140),("Black Tea","Hot Beverages",30),
    ("Milk Tea","Hot Beverages",35),("Lemon Tea","Hot Beverages",40),
    ("Black Coffee","Hot Beverages",60),("Milk Coffee","Hot Beverages",80),
    ("Hot Lemon with Honey","Hot Beverages",140),
]

token = os.environ["TOKEN"]
ok = 0
for name, category, price in default_foods:
    payload = json.dumps({"name": name, "category": category, "price": price})
    result = subprocess.run(
        ["curl", "-s", "-X", "POST", "https://foodisfast.quantumla.workers.dev/api/foods",
         "-H", "Content-Type: application/json",
         "-H", f"Authorization: Bearer {token}",
         "-d", payload],
        capture_output=True, text=True
    )
    if '"item"' in result.stdout:
        ok += 1
print(f"Seeded {ok}/{len(default_foods)} items")
PYEOF
