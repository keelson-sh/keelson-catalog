---
description:
  The core rules for React components and hooks. Read before you write or change
  a component.
applies-to: ["**/*.jsx", "**/*.tsx"]
---

# React

- **Follow the project.** Use the state, data-fetching, styling and testing
  patterns the code around you already uses. Read the React version from the
  package manifest (`stack.manifests`) before you use a newer API.
- **Render is pure.** A component returns the same output for the same props,
  state and context. Do not change props, state, outside variables or the page
  while rendering. Side effects belong in event handlers, and in effects when
  nothing else fits.
- **Hooks at the top level.** Call hooks only at the top of a component or a
  custom hook, never in a condition, loop or callback. Name a custom hook
  `use<Something>`, and make it one only when it calls other hooks.
- **Keep state minimal.** Store only what cannot be computed. Compute the rest
  while rendering, and do not copy props into state. Keep state as close as
  possible to the components that use it.
- **Update state immutably.** Replace objects and arrays instead of changing
  them. Pass an updater function when the next state depends on the previous
  one.
- **Effects synchronize with outside systems.** Use an effect to connect to
  something outside React, such as a subscription, a timer or a widget, and
  return a cleanup for it. Do not use one to compute values from props or state,
  or to react to a user's action. List every value the effect reads in its
  dependencies, and do not silence the linter's warning about them.
- **Stable keys.** Give list items a key from the data, such as an id. Use the
  index only for a list that never reorders, filters or inserts.
- **Define components at the top level** of a module, never inside another
  component, or React remounts them and loses their state on every render.
- **Accessible by default.** Use the native element for the job: a `button` for
  actions, a link for navigation, a `label` for each input. Every image has
  meaningful `alt` text or an empty one if it is decoration.

To design a new component, review one, or fix slow rendering, follow the
[react-components skill](../skills/react-components/SKILL.md).
