#!/bin/zsh
set -euo pipefail

LABEL="io.procitec.procitec-io.localhost"
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
PLIST_DIR="$HOME/Library/LaunchAgents"
PLIST_PATH="$PLIST_DIR/$LABEL.plist"
LOG_DIR="$HOME/Library/Logs/procitec-io"
START_SCRIPT="$REPO_DIR/scripts/start_local_site.sh"
LAUNCHCTL_BIN="/bin/launchctl"

mkdir -p "$PLIST_DIR" "$LOG_DIR"

cat > "$PLIST_PATH" <<EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>$LABEL</string>

  <key>ProgramArguments</key>
  <array>
    <string>/bin/zsh</string>
    <string>$START_SCRIPT</string>
  </array>

  <key>WorkingDirectory</key>
  <string>$REPO_DIR</string>

  <key>RunAtLoad</key>
  <true/>

  <key>KeepAlive</key>
  <true/>

  <key>StandardOutPath</key>
  <string>$LOG_DIR/stdout.log</string>

  <key>StandardErrorPath</key>
  <string>$LOG_DIR/stderr.log</string>
</dict>
</plist>
EOF

if "$LAUNCHCTL_BIN" print "gui/$(id -u)/$LABEL" >/dev/null 2>&1; then
  "$LAUNCHCTL_BIN" bootout "gui/$(id -u)" "$PLIST_PATH" >/dev/null 2>&1 || true
fi

"$LAUNCHCTL_BIN" bootstrap "gui/$(id -u)" "$PLIST_PATH"
"$LAUNCHCTL_BIN" enable "gui/$(id -u)/$LABEL"
"$LAUNCHCTL_BIN" kickstart -k "gui/$(id -u)/$LABEL"

cat <<EOF
Installed LaunchAgent: $PLIST_PATH
Service label: $LABEL
Local URL: http://127.0.0.1:3000/apps/
Stdout log: $LOG_DIR/stdout.log
Stderr log: $LOG_DIR/stderr.log
EOF
