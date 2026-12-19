---
description:
  How to write TypeScript so the types tell the truth. Read before you write or
  change a TypeScript file.
applies-to: ["**/*.ts", "**/*.tsx", "**/*.mts", "**/*.cts"]
---

# TypeScript

The compiler is a test suite that runs on every line. Write types that let it
catch mistakes, and never trade a real check for a quiet build.

## Follow the project first

- The project's `tsconfig.json` and the code around you set the conventions:
  `type` or `interface`, import style, naming, module layout. Match them.
- Do not loosen compiler options, add a lint exception or widen a type to make
  an error go away. Fix the cause. If you cannot, ask the user.

## Types that tell the truth

- Do not use `any`. Take `unknown` and narrow it with a check the compiler
  understands: `typeof`, `instanceof`, `in`, or a type guard function.
- Do not use `as` to silence an error. An assertion is a claim the compiler
  cannot check; use one only when you can say in a short comment why it holds.
  The same goes for the non-null `!`.
- When an error must stay, use `@ts-expect-error` with a reason, not
  `@ts-ignore`, so the comment fails once the error is gone.
- Annotate the parameters and return types of exported functions. Let inference
  type local variables.
- Derive types from one source of truth with `typeof`, `keyof`, `Pick`, `Omit`,
  `ReturnType` and the like, instead of writing the same shape twice.
- Use `satisfies` to check an object against a type without losing its literal
  types, and `as const` for fixed lists and lookup tables.
- Mark data that should not change as `readonly`.

## Check data where it enters

Data from the network, files, storage, environment variables, URL parameters and
user input has no type until you check it. Parse it once, at the boundary, into
a typed value: with the validation library the project uses, or with a
hand-written check. Code past the boundary then trusts the type. A type
annotation on unchecked data is a guess.

## Make invalid states impossible

- Model a value that can be in one of several states as a discriminated union,
  such as `{ status: "loading" } | { status: "error"; error: Error }`, not as
  optional fields and flags that must agree.
- Handle every member of a union. End a `switch` over one with a `default` that
  assigns the value to `never`, so a new member fails the build until it is
  handled.
- Prefer a union of string literals to an `enum` in new code, unless the project
  uses enums.
- Use a branded type, such as `string & { readonly brand: "UserId" }`, when two
  values share a type but must not be swapped.
- Add a generic only when it links the types of inputs and outputs. A type
  parameter used once is an `unknown` with extra steps.

## Errors and promises

- A caught value is `unknown`. Narrow it before you read its fields.
- Await or return every promise, or mark it as deliberately not awaited with
  `void` and handle its rejection. A floating promise hides its errors.
- When a function can fail in ways the caller must handle, put the failure in
  the return type rather than throwing for ordinary outcomes.

## Before you finish

Type errors count as failures. Run the command that type-checks the project,
usually the build (`commands.build`) or the linter (`commands.lint`), and read
its output. If neither checks types, ask the user how the project does.
