# Third-party software, fonts, models and pictures

| What | Where it is used | Licence |
|---|---|---|
| [Vazirmatn](https://github.com/rastikerdar/vazirmatn) — Saber Rastikerdar | text font | SIL Open Font License 1.1 |
| [Lalezar](https://github.com/BornaIz/Lalezar) — Borna Izadpanah | display font in the designs | SIL Open Font License 1.1 |
| [Markazi Text](https://github.com/BornaIz/markazitext) — Borna Izadpanah | serif font in the designs | SIL Open Font License 1.1 |
| [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) — Microsoft | runs the background-removal models on the phone | MIT |
| [U²-Net](https://github.com/xuebinqin/U-2-Net) (U²-Netp) — Xuebin Qin et al. | fast background removal (`static/ai/u2netp.onnx`) | Apache 2.0 |
| [DIS / IS-Net](https://github.com/xuebinqin/DIS) (isnet-general-use) — Xuebin Qin et al., ONNX export from [rembg](https://github.com/danielgatis/rembg) (MIT) | precise background removal (`static/ai/isnet-w8-*.bin`: weights stored as 8-bit, split in two) | Apache 2.0 |
| [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) — Vanilagy | writes the MP4 videos | MIT |
| [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) — Kazuhiko Arase | QR codes on the designs. "QR Code" is a registered trademark of DENSO WAVE INCORPORATED | MIT |
| [FluidR3 GM](https://member.keymusician.com/Member/FluidR3_GM/index.html) sound font — Frank Wen | the instruments the music pieces were played with (`tools/music`, rendered with [FluidSynth](https://www.fluidsynth.org/), LGPL 2.1, not shipped) | MIT |
| Coffee photograph — Rachel Michetti, courtesy of Pikolo Espresso Bar, from [scikit-image](https://scikit-image.org/) | sample photo in the tests and on the intro page | CC0 |

The music pieces (`static/music/`) are this project's own: the notes are written in `tools/music/tracks.py` and played with the FluidR3 GM sound font. When a piece cannot be fetched, the app makes music with its own code (`src/music.js`).
The other sample photos (perfume, cream jar, bottle, logo) were drawn in code for this project.
