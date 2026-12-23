#!/bin/bash
# Fabrica piezas en paralelo: hacer.sh carpeta pieza [pieza…]. Necesita Blender.
B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender};D=$1;shift;mkdir -p "$D";A=$(cd "$(dirname "$0")";pwd)
printf '%s\n' "$@" | xargs -P 4 -I{} sh -c '"$0" -b --factory-startup --python-exit-code 1 --python "$1/taller.py" -- "$2" {} 2>&1 | grep -E "^[hmxc]_|Error|error|File|Trace" ' "$B" "$A" "$D"
