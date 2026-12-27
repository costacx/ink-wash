---
name: ink-wash
description: >-
  Builds ink wash animations, videos and pictures in code: sumi-e and shan shui looks with wet ink that spreads, dry
  brush strokes, rice paper, mist, mountains, pines, animals, brush lettering and a red seal, exported as MP4
  (vertical 9:16 or any size). Use when something should look like East Asian brush painting, sumi-e, Chinese ink or
  black watercolour, or when the user asks for tinta china or aguada. Not for woodblock prints, coloured watercolour
  stories, comic inking or real calligraphy in Chinese or Japanese.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Ink Wash

In this painting **what is not painted is the most important thing**. Few strokes, each one once, and a lot of paper. `assets/ink.js` has the ink, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Half of the paper stays empty.** It is sky, water, mist and silence.
2. **Three inks:** black for what is near, grey for what is far, and almost water for the rest.
3. **One stroke for each thing.** A leaf is one, a body is two. Do not correct.
4. **Wet and dry together.** A wash without a dry stroke is a stain, and a dry stroke without a wash is a drawing.
5. **Mist cuts every mountain** before its foot.
6. **One colour, and only once.** If everything is red, nothing is.
7. **Slow.** Things arrive, stay and go.

## Steps

1. **Choose one image and one event:** a boat and a fish, a branch and a bird.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the image, the words, the signature and the seal.
3. **Put the far things first,** pale, then `mist`, then the near ones, black.
4. **Keep in `still`** all that does not move. It is drawn once, and the video is made much faster.
5. **Draw the hero** with 10 or 20 strokes, round (0, 0).
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/panda.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Strokes are born with `k`,** from their start to their end, in the order of a hand.
- **Blots grow fast and then slowly.** Use one to begin.
- **Mist moves sideways,** a few units in ten seconds.
- **An animal is the only fast thing,** and only for a second.
- **To change the scene,** let the mist cover it. Never a cut.

## Before rendering

- [ ] Half of the picture is paper.
- [ ] The far mountains are paler than the near ones.
- [ ] There is one red thing at a time.
- [ ] Each stroke has a thick part and a thin one.
- [ ] For vertical social video: the words are in the upper third, where there was sky.

## Do not

- Write Chinese or Japanese characters that you have not checked, or decorate with them.
- Put the name or the seal of a real painter.
- Draw closed outlines all round. Leave openings: the eye closes them.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
