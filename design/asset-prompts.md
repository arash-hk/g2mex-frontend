# G2MEX · prompts for generated assets (15 Dec 2026)

One world for every generated asset: **the desk**. Top-down, a sheet of off-white dot-grid paper on a
near-black surface, a graphite sketch, and **one** cobalt-blue accent. It is the same world as the
sketch already in the FDE card (`public/fde/sketch.jpg`), so the site keeps one look: the idea starts
on paper (dots, pencil), and the site's drawings make it solid.

**Rules for every image**
- Use `public/fde/sketch.jpg` as the **style / image reference** (Midjourney `--sref`, Gemini or GPT
  image reference, Firefly "style reference"), so paper, light, pencil and blue match.
- No letters, words, numbers or logos anywhere: generators misspell them, and text in images can't be translated or read by screen readers.
- No people's faces. Hands are fine.
- Make 3 variants of each and send them all; I pick and crop.
- Format: PNG or high-quality JPG, at least **2000 px wide**, 3:2 unless stated otherwise.

---

## Shared base prompt (paste first, then the image's own part)

```text
Straight top-down photograph, perfectly centred, of a single sheet of warm off-white dot-grid
paper lying flat on a uniform near-black matte surface (#0A0B0D), nothing else in the background,
no table edge, no window. Soft even light from above with a gentle falloff toward the corners and
a very soft shadow under the paper. A graphite pencil with no printing on it lies parallel to the
right edge of the paper. The drawing on the paper is a quick, confident hand-drawn graphite pencil
sketch with slightly imperfect lines and a few faint construction lines; the only colour is one
element filled in with cobalt blue coloured pencil (#0022FF). No letters, no words, no numbers,
no logos anywhere. Minimal, calm, premium editorial still life, muted tones, high detail paper texture.
```

**Negative prompt** (if the tool supports one):
```text
text, letters, numbers, words, logo, watermark, brand name, face, person, clutter, extra objects,
coffee cup, plant, laptop, colourful, neon, gradient background, perspective angle, tilted paper
```

Midjourney suffix: `--ar 3:2 --style raw --v 7 --sref <link to sketch.jpg>`

---

## 1 · The desk series: one sketch per stage (Process section)

**Where it goes:** in Process, each of the six stages gets its artifact.
- **Desktop:** the image appears beside the stage, in a small frame, when that stage is active on scroll.
- **Mobile:** a small image above each stage.

The Prototype stage already has its sketch (the FDE card), so five images are needed. They make the six stages concrete: you can see what each step produces.

Add each part below **after** the shared base prompt:

**01 · Discover** (audience and revenue sizing)
```text
On the paper, centred: three concentric circles drawn in pencil, the smallest inner circle filled
in with cobalt blue; around them a loose scatter of small pencil dots like a scatter plot, a few of
the dots circled; one short arrow pointing from the scatter toward the circles.
```

**02 · Strategy** (go-to-market plan)
```text
On the paper, centred: a long horizontal timeline line with five evenly spaced tick marks; small
empty rectangles sketched above three of the ticks like milestones; a thin second path branching
off and rejoining; the last milestone marked with a small flag shape filled in cobalt blue.
```

**04 · Build** (the full product)
```text
On the paper, centred: a simple laptop outline seen from the front, its screen filled with a grid
of empty pencil rectangles like an app layout; to the right, three small UI components sketched
like a parts list (a rounded button, a card, a toggle switch), the toggle switch filled in cobalt blue.
```

**05 · Launch** (analytics after launch)
```text
On the paper, centred: a line chart drawn in pencil that rises in uneven steps from left to right,
the final rising segment traced in cobalt blue and ending in a small filled circle; below it a
short row of thin bar columns of different heights.
```

**06 · Automate** (workflows and AI agents)
```text
On the paper, centred: a flow diagram, four small rounded boxes on the left each connected by a
dotted pencil line to one central circle, and three small rounded boxes on the right connected
from it; the central circle filled in cobalt blue, the connecting lines on its right drawn solid.
```

**Size:** 3:2, at least 2000×1333. Keep the same position and framing in all five images (the paper in the same place, the pencil on the right), so they look like one series.

---

## 2 · The 404 page (a page that doesn't exist)

**Where it goes:** a 404 page has not been designed yet; right now Next.js's default page shows. With this image beside a short line and an "Back to home" button, it becomes the brand's page.

After the shared base prompt:
```text
On the paper: a single pencil line starts at the left edge of the sheet with a small cobalt-blue
dot at its start, runs confidently across, and stops abruptly just past the middle of the page;
a small white rectangular eraser lies right where the line ends, with a few eraser crumbs around it.
The rest of the sheet is empty.
```
**Size:** 3:2, at least 2000×1333.

---

## 3 · The FDE sketch, drawn by hand (optional video)

**Where it goes:** the FDE card, desktop only. Instead of the still sketch, a 4–5 second clip plays once: a hand draws the same sketch. When it ends, our solid screen is drawn over it, as now.
- **Mobile and reduced motion:** the current still image.
- **Note:** registration is hard. The last frame has to match `sketch.jpg` closely, or the solid screen won't sit on it. That's why it's optional and should come after the two items above.

Tool: a model with **first/last frame** control (Veo, Kling, Runway Gen-4, Luma): give a blank sheet as the first frame and `public/fde/sketch.jpg` as the **last frame**.

```text
Static top-down camera, locked off, no camera movement. A sheet of off-white dot-grid paper on a
near-black matte surface, soft even light from above. A hand holding a graphite pencil enters from
the right and quickly sketches a smartphone wireframe: first the rounded phone outline, then a short
title bar, a thin line, a row of five small circles (filling in the middle one), a two-by-two grid of
rounded pills, two thin lines, and finally colours a wide button at the bottom with a cobalt-blue
pencil. The hand lifts and leaves the frame to the right; the pencil is laid down parallel to the
right edge of the paper. Natural, quick, confident drawing. No text, no letters, no logos, no face.
```
**Spec:** 4–5 s, 24 or 30 fps, 1920×1280 (3:2), MP4 (H.264), **no sound**. First frame a blank sheet, last frame as close to `sketch.jpg` as possible.

---

## Things I don't recommend generating (and why)
- **Team or client photos:** AI faces would read as real people. Real photos are needed here.
- **Testimonials, logos, figures:** never generated. Only real and confirmed ones.
- **Hero, Services, Contact globe:** the motion is drawn in code, and a generated image would break their dot language.
- **Device mockups for case studies:** the team's real screens are better. Critique W3 only asked for one shared background colour; that's a job for Figma, not AI.
