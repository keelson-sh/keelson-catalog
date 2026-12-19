---
name: react-components
description:
  Designs, writes and reviews React components. Decides where state lives,
  removes effects that are not needed, shapes component APIs by composition
  instead of boolean props, and fixes slow renders by measuring first. Use when
  building or refactoring components, reviewing React code, or when a React
  interface re-renders too much.
---

# React components

Work through the steps in order. Two reference files hold the detail:

- [state-and-effects.md](state-and-effects.md): where state lives, when an
  effect is the right tool, fetching data, and rendering performance.
- [composition.md](composition.md): component APIs that grow by composition
  instead of by flags.

## 1. Read what is there

- Read the React version in the package manifest (`stack.manifests`), and the
  framework, if any, that renders the app. Newer APIs and server rendering
  change what is allowed.
- Find two or three components like the one you need. Note how they hold state,
  fetch data, style, name props and test. Follow those patterns unless the user
  asks you to change them.
- Look for an existing component that already does the job, or nearly does.
  Extending it usually beats adding a second one.

## 2. Decide where state lives

List the data the component shows and changes. For each piece, decide with
[state-and-effects.md](state-and-effects.md#where-state-lives):

- Can it be computed from props or other state? Then it is not state.
- Which components read it? It lives in their closest common parent, or in a
  context or store when many distant components need it.
- Does it come from a server? Then it is server data, held by the project's
  data-fetching layer, not copied into local state.

## 3. Shape the API

Write the props before the body. Use [composition.md](composition.md):

- Accept `children`, or a few named slots, for content the caller controls.
- Give each variation its own component, or one `variant` prop with named
  values, rather than a growing list of boolean props.
- Split a component that does several jobs into parts that share state through
  context, so callers put together only the parts they need.

## 4. Write it

- Keep the render pure and the effects few. Before you write an effect, check
  [the list of effects you do not need](state-and-effects.md#effects-you-do-not-need).
- Handle the loading, empty and error states, not only the filled one.
- Write tests that act as a user does: find elements by role and label, click
  and type, and check what appears. Do not test internal state.

## 5. Check performance only when it matters

Do not add memoization by default. When an interaction feels slow, or the user
asks, measure first, then fix the cause: see
[rendering performance](state-and-effects.md#rendering-performance). If the
project uses a compiler that memoizes automatically, do not add manual
memoization at all.

## 6. Prove it works

- Run the tests (`commands.test`) and the linter (`commands.lint`), including
  the hooks rules, and read the output.
- Start the app with the dev command (`commands.dev`) and use the component:
  each state, the keyboard, and a narrow screen. Check the browser console for
  warnings, such as missing keys.

## Reviewing a component

When asked to review React code, check it against the project's React rule and
these points, and report each finding with the line and a fix:

- An effect that computes a value, mirrors a prop, or responds to a user's
  action.
- State that duplicates other state or props.
- A component defined inside another component.
- A key that is an index in a list that changes.
- Several boolean props that select a layout or a mode.
- Memoization that nothing measured, or a slow path nothing memoized.
- Missing loading, empty or error states.
