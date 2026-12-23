#!/bin/bash
# Prepara los coches: hacer.sh lote.glb furgoneta.glb carpeta. Necesita Blender y python3 con numpy y Pillow.
set -e
B=${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender};A=$(cd "$(dirname "$0")";pwd);mkdir -p "$3"
python3 "$A/atlas.py" "$1" "$3/mapa.webp"
"$B" -b --factory-startup --python-exit-code 1 --python "$A/taller.py" -- "$1" "$2" "$3" 2>&1 | grep -E "ejes|triáng|placa|Error|File"
python3 "$A/empaquetar.py" "$3" "$3/mapa.webp"
