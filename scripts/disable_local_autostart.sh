#!/bin/zsh
set -euo pipefail

LABEL="io.procitec.procitec-io.localhost"
PLIST_PATH="$HOME/Library/LaunchAgents/$LABEL.plist"
LAUNCHCTL_BIN="/bin/launchctl"
GUI_DOMAIN="gui/$(id -u)"

if "$LAUNCHCTL_BIN" print "$GUI_DOMAIN/$LABEL" >/dev/null 2>&1; then
  "$LAUNCHCTL_BIN" bootout "$GUI_DOMAIN" "$PLIST_PATH" >/dev/null 2>&1 || true
fi

"$LAUNCHCTL_BIN" disable "$GUI_DOMAIN/$LABEL" >/dev/null 2>&1 || true

if [ -f "$PLIST_PATH" ]; then
  rm -f "$PLIST_PATH"
fi

cat <<EOF
Disabled LaunchAgent: $LABEL
Removed plist: $PLIST_PATH
Local URL stopped from auto-starting at login: http://127.0.0.1:4322/
EOF
