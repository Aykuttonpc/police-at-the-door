mkdir -p proof
# The emulator's own home screen can hang and cover the game with a dialog.
# A hang in the game still fails: Android then kills it instead of asking.
adb shell settings put global hide_error_dialogs 1
adb shell am force-stop com.google.android.apps.nexuslauncher
adb install police-at-the-door.apk
adb logcat -c
OK=0
"$HOME/.maestro/bin/maestro" test .maestro/launch.yaml > proof/maestro.txt 2>&1 || OK=1
"$HOME/.maestro/bin/maestro" test .maestro/back.yaml > proof/back.txt 2>&1 || OK=1
adb exec-out screencap -p > proof/last.png
adb logcat -d > proof/device.txt
for n in 1-menu 1b-intro 2-phone 3-door 4-ending 5-share 6-duel 7-back; do
  [ -f "proof/$n.png" ] || find "$HOME/.maestro" . -name "$n*.png" 2>/dev/null | head -1 | xargs -I{} cp {} "proof/$n.png"
done
cat proof/maestro.txt proof/back.txt
exit $OK
