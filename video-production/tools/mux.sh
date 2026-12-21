#!/usr/bin/env bash
# Mux rendered video-only parts with mastered audio, export the three MP4s to the project root.
set -euo pipefail
cd "$(dirname "$0")/.."
ROOT=".."
mkdir -p render/out

# 1) final MP4s with audio (copy video, AAC 192k 48 kHz stereo, faststart)
ffmpeg -y -v error -i render/out/promo.mp4 -i audio/master_promo.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart "$ROOT/output_promo.mp4"

ffmpeg -y -v error -i render/out/walkthrough.mp4 -i audio/master_walkthrough.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart "$ROOT/output_walkthrough.mp4"

# 2) full film: promo + 2 s brand title card + walkthrough (video concat, then combined audio)
printf "file '%s'\n" "$PWD/render/out/promo.mp4" "$PWD/render/out/titlecard.mp4" "$PWD/render/out/walkthrough.mp4" > render/out/concat.txt
ffmpeg -y -v error -f concat -safe 0 -i render/out/concat.txt -c copy render/out/full_video.mp4
ffmpeg -y -v error -i render/out/full_video.mp4 -i audio/master_output.wav -map 0:v:0 -map 1:a:0 \
  -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart "$ROOT/output.mp4"

for f in output_promo.mp4 output_walkthrough.mp4 output.mp4; do
  echo "== $f"
  ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,profile,width,height,pix_fmt,r_frame_rate,color_range,sample_rate,channels,bit_rate -of default=nw=1 "$ROOT/$f" | tr '\n' ' '; echo
done
