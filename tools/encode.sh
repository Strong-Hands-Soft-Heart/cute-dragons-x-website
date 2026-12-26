#!/bin/sh
# Makes the film of a folder of pictures: `sh tools/encode.sh <folder with 0000.jpg...> <name>`, from the top of this folder. Needs ffmpeg.
# The last half second melts into the first one, so the film goes round without a jump.
set -e
from=$1; name=$2
many=$(ls "$from"/*.jpg | wc -l)
mkdir -p public/film src/assets/film
melt="[0:v]split[a][b];[a]trim=start_frame=12,setpts=PTS-STARTPTS[body];[b]trim=end_frame=12,setpts=PTS-STARTPTS[head];[body][head]xfade=transition=fade:duration=0.5:offset=$(awk "BEGIN{print ($many-24)/24}"),format=yuv420p"
ffmpeg -loglevel error -y -framerate 24 -i "$from/%04d.jpg" -filter_complex "$melt" -c:v libx264 -preset slow -crf 27 -movflags +faststart -an "public/film/$name.mp4"
ffmpeg -loglevel error -y -framerate 24 -i "$from/%04d.jpg" -filter_complex "$melt" -c:v libvpx-vp9 -crf 46 -b:v 0 -row-mt 1 -cpu-used 3 -an "public/film/$name.webm"
cp "$from/0000.jpg" "src/assets/film/$name.jpg"
ls -la "public/film/$name.mp4" "public/film/$name.webm"
