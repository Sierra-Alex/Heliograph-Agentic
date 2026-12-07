# Demo video source

Re-render `../heliograph-landing-builder-demo.mp4`:

1. Build the page: `python3 ../../scripts/build_page.py ../../examples/agent-launch.json`, then copy `examples/agent-launch.html` here as `page.html`.
2. `npm install playwright-core@1.48.2` (uses the cached Chrome for Testing in `~/Library/Caches/ms-playwright`).
3. `PREROLL=40200 DSF=2 node record.js` writes about 1,600 JPEG frames to `frames/` (fake clock + seeked animations, so every frame is exact). `PREROLL=40200` offsets the hero dashboard so its Session Replay tab starts building as the hero fills the screen (`HOLD=<seconds>` freezes it instead); `PANELS=1` writes one dashboard still per second to `stills/` for choosing it.
4. H.264: `swift encode.swift frames ../heliograph-landing-builder-demo.mp4 1920 1200 30`
5. AV1 (web): `npm install ffmpeg-static@5.2.0`, then
   `node_modules/ffmpeg-static/ffmpeg -framerate 30 -i frames/f%05d.jpg -vf "scale=1920:1200:flags=lanczos:out_color_matrix=bt709,format=yuv420p10le" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:v libsvtav1 -preset 5 -crf 28 -g 300 -movflags +faststart -tag:v av01 ../heliograph-landing-builder-demo-av1.mp4`

The chat transcript in `demo.html` is choreographed for the video. The landing page in it is the real builder output.
