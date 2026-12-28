#!/bin/bash
# Compila, prova, controlla in Chrome (casi, axe, larghezze, iframe, stampa).
cd "$(dirname "$0")/.." || exit 1
node build.mjs && node --test test/ | grep -E "✖|ℹ (pass|fail)"
node verifica/cdp.mjs > /dev/null || echo "ERRORE nel controllo Chrome"
node -e 'const r=JSON.parse(require("fs").readFileSync("verifica/s3/rapporto.json"));console.log("casi",Object.values(r.casi).every(x=>x.ok),"axe",Object.keys(r.axe).length,Object.values(r.axe).every(x=>!x.violazioni.length&&!x.incomplete.length),"tagli",Object.values(r.larghezze).flat().length,"pagine",JSON.stringify(r.pagineStampa))'
