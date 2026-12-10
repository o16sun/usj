import json
import re
from datetime import datetime, timezone, timedelta
import requests
from bs4 import BeautifulSoup

JST = timezone(timedelta(hours=9))
HEADERS = {"User-Agent": "Mozilla/5.0 (compatible; USJRoutePlanner/1.0)"}

# アプリ側の spot id と、サイト表記の対応キーワード
KEYWORD_MAP = {
    "mario_kart": ["マリオカート"],
    "yoshi": ["ヨッシー・アドベンチャー", "ヨッシー"],
    "dk_mine": ["ドンキーコング", "クレイジー・トロッコ"],
    "hp_fj": ["フォービドゥン・ジャーニー", "フォービドゥン"],
    "hp_hippo": ["ヒッポグリフ"],
    "jaws": ["ジョーズ"],
    "waterworld": ["ウォーターワールド"],
    "fly_dino": ["フライング・ダイナソー", "フライング恐竜"],
    "jp_ride": ["ジュラシック・パーク・ザ・ライド"],
    "minion_ride": ["ミニオン・ハチャメチャ・ライド"],
}


def parse_wait_minutes(text: str):
    m = re.search(r"(\d{1,3})\s*分", text)
    if m:
        return int(m.group(1))
    return None


def scrape_site(url: str) -> dict:
    result = {}
    try:
        r = requests.get(url, headers=HEADERS, timeout=15)
        r.raise_for_status()
        r.encoding = r.apparent_encoding or "utf-8"
        soup = BeautifulSoup(r.text, "html.parser")
        # 行・カード単位でテキストを走査
        for el in soup.find_all(["tr", "li", "div", "article"]):
            txt = " ".join(el.get_text(" ", strip=True).split())
            if not txt or len(txt) > 160 or "分" not in txt:
                continue
            mins = parse_wait_minutes(txt)
            if mins is None:
                continue
            for spot_id, keywords in KEYWORD_MAP.items():
                if spot_id not in result and any(kw in txt for kw in keywords):
                    result[spot_id] = mins
    except Exception as e:
        print(f"Warn ({url}): {e}")
    return result


def main():
    info_waits = scrape_site("https://usjinfo.com/wait/")
    asumirai_waits = scrape_site("https://usjreal.asumirai.info/")

    merged = {}
    sources_used = []
    if asumirai_waits:
        merged.update(asumirai_waits)
        sources_used.append("asumirai")
    if info_waits:
        # usjinfoで取れた値があれば上書きまたは補完
        merged.update(info_waits)
        sources_used.append("usjinfo")

    out = {
        "updatedAt": datetime.now(JST).strftime("%Y-%m-%d %H:%M JST"),
        "source": "+".join(sources_used) if sources_used else "fallback",
        "waits": merged,
    }
    with open("wait-times.json", "w", encoding="utf-8") as f:
        json.dump(out, f, ensure_ascii=False, indent=2)
    print("Saved wait-times.json:", out)


if __name__ == "__main__":
    main()
