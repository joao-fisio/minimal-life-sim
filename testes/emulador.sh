#!/usr/bin/env bash
set -euo pipefail
APP=app.minimallifesim
mkdir -p fotos
ADB=$(command -v adb); adb() { timeout 90 "$ADB" "$@"; }
versao() { adb shell dumpsys package $APP | grep -oE 'versionCode=[0-9]+' | head -1; }
adb install anterior.apk; echo "instalada: $(versao)"
adb shell settings put global hide_error_dialogs 1
adb shell settings put global heads_up_notifications_enabled 0
adb shell pm disable-user --user 0 com.google.android.gms || true
adb shell wm size 720x1520; adb shell wm density 320; sleep 15
adb logcat -c
guardar() {
  if ! timeout 10 "$ADB" get-state > /dev/null 2>&1; then echo 'o emulador morreu:'; free -m; sudo dmesg | grep -iE 'out of memory|killed process|segfault' | tail -5 || true; return 0; fi
  adb logcat -d > fotos/log-completo.txt || true
  grep -E "chromium|AndroidRuntime|ActivityTaskManager|ActivityManager|lowmemorykiller|$APP" fotos/log-completo.txt | tail -250 > fotos/log.txt || true
  adb shell dumpsys activity exit-info $APP > fotos/saidas.txt || true
  adb shell dumpsys activity activities | grep -E "ResumedActivity|$APP" > fotos/atividades.txt || true
}
trap guardar EXIT
foto() { adb exec-out screencap -p > "fotos/$1.png"; }
abrir() { adb shell am start -W -n $APP/.MainActivity; }
tela() { adb shell rm -f /sdcard/t.xml; adb shell uiautomator dump /sdcard/t.xml > /dev/null 2>&1 || true; { adb shell cat /sdcard/t.xml 2> /dev/null || true; } | sed 's/<node/\n<node/g'; }
no_ar() {
  if grep -qF "isn't responding" <<< "$1" && ! grep -qF "Minimal Life Sim isn't responding" <<< "$1"; then local w; w=$(echo "$1" | grep -F 'text="Wait"' | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | tail -1 | grep -oE '[0-9]+' | tr '\n' ' ' || true); if [ -n "$w" ]; then set -- "$1" $w; adb shell input tap $((($2 + $4) / 2)) $((($3 + $5) / 2)); echo "aviso do emulador dispensado"; fi; return 0; fi
  if [ -n "$1" ] && ! grep -qF "$APP" <<< "$1"; then echo "o app não estava na tela; abrindo de novo"; abrir > /dev/null || true; sleep 6; fi
}
tocar() {
  for _ in $(seq 1 12); do
    local z c; z=$(tela); no_ar "$z"; c=$(echo "$z" | grep -F "$1" | grep -oE 'bounds="\[[0-9]+,[0-9]+\]\[[0-9]+,[0-9]+\]"' | tail -1 | grep -oE '[0-9]+' | tr '\n' ' ' || true)
    if [ -n "$c" ]; then set -- "$1" $c; adb shell input tap $((($2 + $4) / 2)) $((($3 + $5) / 2)); echo "tocou em: $1"; return 0; fi
    sleep 5
  done
  foto "faltou"; echo "não achou na tela: $1"; return 1
}
esperar() { for _ in $(seq 1 12); do if tela | grep -qF "$1"; then return 0; fi; sleep 5; done; foto faltou; echo "não apareceu: $1"; return 1; }
abrir; esperar 'Pular'; for i in 1 2 3 4 5 6; do foto 0-abertura-$i; sleep 4; done
for _ in $(seq 1 10); do t=$(tela); if grep -qF 'Escolher lugar' <<< "$t"; then break; elif grep -qF 'text="Pular"' <<< "$t"; then tocar 'Pular'; elif grep -qF "$APP" <<< "$t"; then adb shell input keyevent KEYCODE_BACK; else abrir > /dev/null || true; fi; sleep 6; done; foto 1-inicio
tocar 'Escolher lugar'; sleep 3; foto 1b-lugares; tocar 'Início'; sleep 3; tocar 'Criar um reality'; sleep 4; foto 2-regras
tocar 'Ver as pessoas'; sleep 4; foto 3-elenco
gente() { local g; for _ in 1 2 3 4 5 6 7 8; do g=$(tela | grep -oE '[^"]*[0-9]+ anos[^"]*' | sort -u || true); if [ -n "$g" ]; then echo "$g"; return 0; fi; grep -qF "$APP" <<< "$(tela)" || abrir > /dev/null; sleep 5; done; return 1; }
antes=$(gente)
nav=$(adb shell cmd overlay list android | grep -F '[ ]' | grep -oE 'com.android.internal.systemui.navbar.(threebutton|gestural)' | head -1 || true); echo "troca de tema: $nav"
adb shell cmd overlay enable-exclusive --category "$nav"; sleep 10
[ "$antes" = "$(gente)" ] || { foto faltou; echo "o elenco mudou quando a tela foi recriada"; exit 1; }
echo "o elenco sobreviveu à tela recriada"
adb shell input keyevent KEYCODE_HOME; sleep 4; adb shell am kill $APP; sleep 2; adb shell pidof $APP || echo "app encerrado em segundo plano"
abrir; sleep 10; foto 3-elenco-retomado
[ "$antes" = "$(gente)" ] || { foto faltou; echo "o elenco se perdeu quando o sistema encerrou o app"; exit 1; }
echo "o elenco voltou do rascunho"
tocar 'Assistir'; sleep 25; foto 4-filme
adb shell input tap 360 620; sleep 1; tocar '20×' || true; sleep 40; foto 5-filme-depois
adb shell input keyevent KEYCODE_HOME; sleep 3
adb shell am force-stop $APP; sleep 2
adb install -r minimal-life-sim.apk; echo "atualizada: $(versao)"
abrir; sleep 10; foto 6-atualizado
achou=0
for _ in 1 2 3 4 5 6; do
  tela > fotos/tela.xml || true
  if grep -qF 'Começar outro mundo' fotos/tela.xml && grep -qE 'Dia [0-9]+, [0-9:]+\. [0-9]+ pessoas' fotos/tela.xml; then achou=1; break; fi
  grep -qF "$APP" fotos/tela.xml || abrir
  sleep 8
done
[ $achou = 1 ] || { foto faltou; echo "o universo não ficou guardado"; exit 1; }
tocar 'Continuar'; sleep 12; foto 7-continua
guardar
echo "vezes em que a tela foi recriada: $(grep -c 'finishDrawing of relaunch.*'$APP fotos/log-completo.txt || true)"
if grep -A3 "FATAL EXCEPTION" fotos/log-completo.txt | grep -q $APP; then echo "o app caiu"; exit 1; fi
if grep -A1 -F "process=$APP reason" fotos/saidas.txt | grep -qE 'reason=(4|5|6) '; then echo "o app caiu ou travou"; grep -F "process=$APP reason" fotos/saidas.txt; exit 1; fi
if grep -q "ANR in $APP" fotos/log-completo.txt; then echo "o app travou"; exit 1; fi
if grep -E "chromium.*(Uncaught|Error)" fotos/log-completo.txt | grep -q minimallifesim; then echo "erro na página"; grep -E "chromium.*(Uncaught|Error)" fotos/log-completo.txt | head; exit 1; fi
adb shell pidof $APP
