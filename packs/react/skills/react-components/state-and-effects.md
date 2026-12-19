# State, effects and performance

## Where state lives

- **Computed values are not state.** A full name from first and last name, a
  filtered list from a list and a query: compute them while rendering. If the
  computation is slow and measured, cache it with `useMemo`.
- **One source of truth.** Two pieces of state that must agree will drift. Store
  the selected item's id, not a copy of the item. Replace flags that must agree,
  such as `isLoading` and `isError`, with one `status` value.
- **Closest common parent.** Put state in the nearest component above every
  component that reads it, and pass it down. Move it into context or a store
  only when passing it through many layers gets in the way.
- **Server data is a cache.** Data from a server has its own copy, may be stale
  and may be shared. Use the project's data-fetching layer for it. Keep only
  what the user is editing in local state.
- **Reset with a key.** To reset a component's state when an input changes, such
  as a form for a different record, render it with `key={record.id}`. React then
  starts it fresh.
- **Initial state from a function.** When the initial value is costly to build,
  pass a function, `useState(() => build())`, so it runs once.
- **Updater functions.** Write `setCount((c) => c + 1)` when the next state
  depends on the previous one. Several updates in one event then all apply.

## Effects you do not need

An effect runs after the render is on the screen. Used for anything other than
an outside system, it costs an extra render and often shows a wrong value first.

| You want to                                  | Instead of an effect                                                                     |
| -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Compute a value from props or state          | Compute it while rendering.                                                              |
| Reset all state when a prop changes          | Pass that prop as the `key`.                                                             |
| Adjust part of the state when a prop changes | Compute it from the prop while rendering, or store the previous prop and compare.        |
| Run code because the user did something      | Run it in the event handler. Effects are for code that runs because the component shows. |
| Tell the parent that state changed           | Call the parent's callback in the same event handler that changes the state.             |
| Chain effects that set state in turn         | Compute the next state in one event handler.                                             |
| Read an outside store                        | Use `useSyncExternalStore`, or the store's own hook.                                     |
| Initialize the app once                      | Run it at module level, or guard it with a module-level flag.                            |

When an effect is right:

- Return a cleanup that undoes what it started: unsubscribe, clear the timer,
  close the connection. In development React mounts components twice to show a
  missing cleanup.
- List every value it reads in the dependency array. When the list feels wrong,
  change the code, for example by moving a function inside the effect, not the
  list.
- Keep each effect to one job. Two unrelated jobs are two effects.

## Fetching data

Prefer the project's data-fetching layer or the framework's loaders. They handle
caching, races and errors. When you must fetch in an effect:

- Ignore a response that arrives after the inputs changed. Set a flag in the
  cleanup, or abort the request with an `AbortController`.
- Handle loading, error and empty results.
- Start independent requests together, not one after another. A child that waits
  for its parent's data before it starts its own request makes a waterfall.

## Rendering performance

Measure before you change anything. Use the React profiler in the browser's
developer tools, or the `Profiler` component, and find which components render,
how often, and why.

Then fix the cause, cheapest first:

1. **Move state down.** State that changes often, such as an input's value,
   belongs in the smallest component that needs it, so fewer components
   re-render.
2. **Pass content as children.** A component that wraps `children` does not
   re-render them when its own state changes.
3. **Keep props stable.** A new object, array or function on every render breaks
   memoization below it. Create it outside the component, or with `useMemo` or
   `useCallback`, only when a memoized child receives it.
4. **Memoize a measured slow component** with `memo`, and its costly
   computations with `useMemo`.
5. **Render less.** Render only the visible rows of a long list with a
   virtualized list. Load rarely used parts later with `lazy` and `Suspense`.
6. **Keep input responsive.** Mark a slow update that follows typing as
   non-urgent with `useTransition` or `useDeferredValue`.

Measure again after each change, and keep it only if it helped.
