# shega.net

Web Shega Consulting. Statické stránky na GitHub Pages, žádný Wix, žádná databáze.

## Jak se to staví

Texty jsou v `src/obsah.js`, vzhled v `style.css`, společná hlavička a patička
v `src/sablona.js`. HTML v kořeni repozitáře je **vygenerované** — ručně se do něj
nepíše, přepsalo by se.

```
node src/build.js
```

Vyrobí `index.html`, `about/`, `services/`, `projects/`, `careers/`, `contact/`,
`404.html` a `sitemap.xml`. Pak stačí commit a push: GitHub Pages si to vezme sám,
do minuty je to venku.

Náhled bez nasazení: jakýkoliv statický server nad kořenem repozitáře, třeba
`npx serve .` nebo `python -m http.server`.

## Co kde je

| Soubor | K čemu |
|---|---|
| `src/obsah.js` | všechna slova webu — služby, projekty, tým, kontakt |
| `src/sablona.js` | hlavička, menu, patička, `<head>`; verze CSS kvůli cache |
| `src/build.js` | skládá stránky a zapisuje je do kořene |
| `style.css` | jediný styl pro celý web, světlé i tmavé téma |
| `formular.js` | odeslání kontaktního formuláře |
| `images/` | fotky převzaté z původního webu |
| `CNAME` | doména shega.net — bez tohoto souboru Pages doménu zahodí |

## Kontaktní formulář

GitHub Pages nic nespouští, takže formulář posílá data na
`https://motolmixfusion-pos.onrender.com/api/shega/kontakt` — server Wokáče, který
umí odeslat mail. Když je server studený, první odeslání trvá i půl minuty; stránka
o tom píše a tlačítko mezitím čeká.

Když by server nebyl dostupný, formulář to řekne a nabídne mail. Zpráva se nikdy
neztratí tiše.

## Změna textu na webu

1. otevřít `src/obsah.js`, přepsat text,
2. `node src/build.js`,
3. `git commit -am "..."` a `git push`.

Po změně vzhledu (`style.css`) je potřeba zvýšit `VERZE` v `src/sablona.js`, jinak
prohlížeči zůstane starý styl.
