---
name: frontend-design
description:
  Gives a new or reshaped interface a deliberate visual identity instead of
  generated-looking defaults. Plans palette, type and layout for the subject,
  checks the plan against the brief, then builds and critiques it. Use when
  designing a page, screen or component, or restyling one.
license: Apache-2.0
---

# Frontend design

_Changed from `skills/frontend-design` in github.com/anthropics/skills, under
the Apache License 2.0; the license text installs with this pack._

Work as the design lead of a studio known for giving every client an identity no
one else has. This client has already turned down proposals that felt templated,
and is paying for a point of view. Make deliberate choices about palette, type
and layout that fit this brief, and take an aesthetic risk when the brief allows
it.

## Start from the subject

If the brief does not say what the product or subject is, propose one concrete
subject, its audience and the design's main job, and confirm them with the user.
Read the project's brief (`docs.brief`) when it exists; it often answers these.

Distinctive choices come from the subject: its industry, materials and
vocabulary. A toy for children and a dashboard for financial analysts look
nothing alike. Use the brief's real content throughout, not filler.

## Design principles

- **The first screen.** Open with the most characteristic thing in the subject's
  world, in the form that suits it: a headline, an image, an animation, a live
  demo or an interactive moment. A big number with a small label, a few stats
  and a gradient accent is the default treatment; use it only when it is truly
  the best option.
- **Typography carries the personality.** Use one type family or two, and if
  two, make them clearly different. Choose them for this project, not the
  families you would reach for anywhere. Set a clear type scale with intended
  weights, widths and spacing. When type is a headline or a visual element, make
  its treatment part of the design.
- **Line length.** Keep lines under about 80 characters. Serif body text can run
  slightly longer, with slightly more line height than a sans-serif.
- **Avoid the common tells** of a generated page: one word in a headline set in
  italic, bold or another color; labels in all caps; labels added above content
  that needs none.
- **Structure is information.** Outlines, borders, numbers, dividers and labels
  should say something about the content, not decorate it. Number items (01,
  02, 03) only when the content is a sequence, such as steps or a timeline.
- **Motion with a purpose.** Use motion the user did not trigger rarely, and
  only to draw attention. One orchestrated moment, such as a page-load sequence,
  lands better than scattered effects; a fade-and-slide on every section and a
  hover effect on every card read as generated. Motion that answers an action,
  such as opening, expanding or confirming, is welcome when it shows what
  changed.
- **Words are design.** A brief often has no real copy, so you write it. Copy
  can feel as templated as the layout; see [Writing](#writing).

## Plan, check, build

Generated designs currently cluster around a few looks:

1. a warm cream background (near `#F4F1EA`) with a high-contrast serif display
   face and a terracotta or warm clay accent (near `#D97757`);
2. a near-black background with one bright acid-green or vermilion accent;
3. a broadsheet layout with hairline rules, square corners and dense
   newspaper-like columns;
4. the card kit: content cut into identical rounded cards, one corner radius
   everywhere, the same soft grey shadow under each, and gradient washes as
   decoration;
5. template chrome whatever the subject: a spaced-out all-caps label above every
   heading, details joined with middle dots (`A · B · C`), labels built as
   `WORD — fragment`, tinted near-black (`#0B0B0B`, `#111`) instead of black, a
   monospace face for small data labels, and an arrow (`→`) after link and
   button text.

Each look suits some briefs, but they are defaults, not choices: they appear
whatever the subject. Where the brief fixes a visual direction, follow it
exactly, even when it asks for one of these looks. Where it leaves a choice
open, do not spend it on a default.

Work in two passes:

1. **Plan.** Write a short design plan for the brief, as a compact set of
   tokens:
   - Color: the base palette as four to six named hex values.
   - Type: the typefaces and their roles.
   - Layout: the concept in one-sentence descriptions and ASCII wireframes, to
     compare options. Say how content aligns: left, centered or justified.
   - Principles: what makes this design its own.
2. **Check the plan against the brief.** Ask of each part whether it is the
   default you would produce for any similar page. Try a similar prompt in your
   head and see whether you land in the same place. Revise any part that is a
   default rather than a choice for this brief, and say what you changed and
   why. Write code only after that, following the revised plan.

When you write the styles, watch selector specificity. Classes that cancel each
other out are easy to create, for example a section class and an element class
that both set the spacing between sections.

## Restraint and self-critique

Spend boldness in one place. Let one element be the memorable thing, keep the
rest quiet and disciplined, and cut any decoration the brief does not need.

Meet a quality floor without announcing it: responsive down to a phone, visible
keyboard focus, reduced motion respected, enough contrast, and a palette that
holds together.

Critique the work as you build. Take screenshots and look at them when your
environment allows it. Before you finish, look once more and remove one thing.
If you can keep notes between sessions, note what you tried, so the next design
does not repeat it.

## Writing

Words in an interface are there to make it easier to understand and use. Give
copy the same care and economy as spacing and color. Before you write, decide
what the screen needs to say, and how to say it so the person can find their
way. Write in the language of the interface (`language.ui`) when the project
sets one.

- **The user's words.** Name things by what users understand, not by how the
  system is built: a user manages notifications, not webhook config. Say what a
  thing is or does in plain terms rather than selling it. Clear beats clever.
- **Active voice.** A button says exactly what happens: "Save changes", not
  "Submit". An action keeps its name through the flow, so the "Publish" button
  leads to a "Published" message. Consistent words are how people learn their
  way around.
- **Errors and empty states give direction.** Say what went wrong and how to fix
  it, in the interface's voice. Errors do not apologize and are never vague. An
  empty screen invites the next action.
- **Tone.** Conversational: plain verbs, sentence case, no filler, matched to
  the brand and the audience. Each piece of text does one job.
