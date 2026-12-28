#!/bin/bash
# Monta o app: ./montar.sh NUMERO_DA_VERSAO   (Ubuntu: apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 openjdk-21-jdk-headless)
set -euo pipefail
V=${1:?diga o número da versão, sempre maior que o anterior}
AQUI=$(cd "$(dirname "$0")" && pwd); T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
for f in assinatura.jks senha.txt; do [ -f "$AQUI/$f" ] || { echo "Falta android/$f. Veja o README."; exit 1; }; done
SDK=/usr/lib/android-sdk/platforms/android-23/android.jar
mkdir -p "$T/classes" "$T/assets/jogo/fontes"
cp "$AQUI"/../web/*.{html,js,css} "$T/assets/jogo/"
cp "$AQUI"/../web/fontes/*.woff2 "$T/assets/jogo/fontes/"
javac -nowarn -source 8 -target 8 -bootclasspath "$SDK" -encoding UTF-8 -d "$T/classes" "$AQUI"/src/app/paginas/*.java
(cd "$T" && dalvik-exchange --dex --min-sdk-version=23 --output=classes.dex classes)
aapt package -f -M "$AQUI/AndroidManifest.xml" -S "$AQUI/res" -A "$T/assets" -I "$SDK" -0 arsc \
  --min-sdk-version 23 --target-sdk-version 34 --version-code "$V" --version-name "1.$V" -F "$T/a.apk"
(cd "$T" && aapt add a.apk classes.dex >/dev/null)
zipalign -f -p 4 "$T/a.apk" "$T/b.apk"
# A chave (assinatura.jks) e a senha dela (senha.txt) ficam fora do repositório. Sem elas, uma versão nova não instala por cima da antiga.
apksigner sign --ks "$AQUI/assinatura.jks" --ks-pass "file:$AQUI/senha.txt" --out "$AQUI/../paginas-errantes.apk" "$T/b.apk"
rm -f "$AQUI/../paginas-errantes.apk.idsig"
apksigner verify --verbose "$AQUI/../paginas-errantes.apk" | head -4
