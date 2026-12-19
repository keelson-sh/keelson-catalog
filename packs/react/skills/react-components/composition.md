# Composition

A component API grows in one of two ways: by more props, or by more pieces the
caller combines. Props are easier at first. Pieces stay easy. Prefer pieces once
a component has more than one or two variations.

## Children over configuration

Let the caller pass content instead of describing it with props.

```tsx
// Grows a prop for every new need
<Card
  title="Plan"
  subtitle="Monthly"
  icon={<StarIcon />}
  footerText="Cancel any time"
/>

// The caller decides what goes inside
<Card>
  <CardHeader>
    <StarIcon /> Plan <small>Monthly</small>
  </CardHeader>
  <CardFooter>Cancel any time</CardFooter>
</Card>
```

When a component needs content in more than one place, take named slots as
props, such as `header` and `actions`, each holding elements.

## No boolean props for modes

Booleans that select a mode multiply: `isCompact`, `isEditing`, `showAvatar`,
`isThreaded` give sixteen combinations, most of them never tested.

- When the variations look alike, use one prop with named values:
  `size="small" | "medium" | "large"`.
- When they behave differently, write a component for each, such as
  `ThreadComposer` and `EditMessageComposer`, built from shared parts. Each one
  says what it is, and holds only the code it needs.

## Compound components

When several parts belong together, such as tabs and their panels or a menu and
its items, give them shared state through a context provided by the parent:

```tsx
<Tabs defaultValue="account">
  <TabList>
    <Tab value="account">Account</Tab>
    <Tab value="billing">Billing</Tab>
  </TabList>
  <TabPanel value="account">…</TabPanel>
  <TabPanel value="billing">…</TabPanel>
</Tabs>
```

- The parent owns the state and provides it in a context. Each part reads it.
- The context's value is an interface: the state, the actions, and any refs the
  parts need. Parts depend on that interface, not on where the state comes from,
  so the same parts work with local state or with a store.
- Throw a clear error when a part is used outside its parent.
- Export the parts together, so callers find them.

## Lift state into a provider

When a component outside a group needs the group's state, such as a save button
outside a form, do not reach in with refs or copy the state up through
callbacks. Move the state into a provider that wraps both, and let both read it.

## Controlled and uncontrolled

A reusable input-like component supports both:

- **Uncontrolled:** it holds its own state, starting from a `defaultValue`.
- **Controlled:** the caller passes `value` and `onChange` and holds the state.

Decide which by whether `value` is passed, and never switch between the two
during the component's life.

## Smaller rules

- Spread the remaining props onto the root element, so callers can add a class,
  an `id` or `aria-*` attributes. Forward the ref to that element where the
  React version needs it.
- Name event props `on<Event>` and their handlers `handle<Event>`.
- Pass functions that return elements, often called render props, only when the
  caller needs data from inside the component to render. Otherwise pass
  elements.
- Do not pass a component's internal state up to its parent through an effect.
  If the parent needs it, the state belongs in the parent.
