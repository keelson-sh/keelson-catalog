---
description:
  How to write Django models, queries, views and settings that stay correct and
  safe. Read before you write or change Python code or templates in a Django
  project.
applies-to: ["**/*.py", "**/templates/**/*.html"]
---

# Python and Django

Django already solves most of what a web app needs. Use its tools before you
write your own, and keep its safety defaults on.

## Follow the project first

- Match the code around you: app layout, function or class-based views, how
  settings are split, how tests are written. Read the Python and Django versions
  from the package manifests (`stack.manifests`) before you use a newer API.
- Catch the narrowest exception you can handle. Never write a bare `except:` or
  an `except Exception: pass` that hides errors.
- Do not use a mutable value, such as `[]` or `{}`, as a default argument.

## Models and migrations

- Every model change ships with its migration. Generate it, read it, and commit
  it with the change. Never edit a migration that has run anywhere shared; add a
  new one.
- A data migration gets models with `apps.get_model`, not by importing them, and
  has a reverse function or says why it cannot be undone.
- Adding a non-null column, a unique constraint or an index can lock a large
  table. Split the change: add the column as nullable, backfill it, then add the
  constraint.
- Put invariants where the database enforces them: `unique`, `UniqueConstraint`,
  `CheckConstraint`, and an `on_delete` chosen on purpose.

## Queries

- A queryset runs when it is iterated, sliced with a step, or passed to `len`,
  `list` or `bool`. Evaluate it once and reuse the result.
- Avoid N+1 queries. A loop or template that reads a related object for each row
  runs one query per row. Use `select_related` for foreign keys and one-to-one
  relations, and `prefetch_related` for many-to-many and reverse relations.
- Filter, count and aggregate in the database with `filter`, `exists`,
  `annotate` and `aggregate`, not in Python. Use `F()` for an update that
  depends on the current value, so concurrent writes do not overwrite each
  other.
- `update()`, `bulk_create()` and `bulk_update()` skip `save()` and its signals,
  and a queryset's `delete()` skips the model's `delete()`. Do not use them
  where that logic must run.
- Use raw SQL only when the ORM cannot express the query, and pass values as
  parameters, never by string formatting.

## Views, forms and validation

- Validate input with a form, a model form or the project's serializer layer.
  Never write `request.POST`, `request.GET` or a request body to the database
  unchecked.
- `save()` does not run model validation. Code that creates objects outside a
  form calls `full_clean()` or validates in another way first.
- Keep views thin: parse the request, call the logic, build the response. Put
  business logic in functions or model methods a test can call without a
  request.
- Scope lookups to what the user may see, as in
  `get_object_or_404(Invoice.objects.filter(owner=request.user), pk=pk)`, so
  nobody reads another user's object by guessing an id.
- A view that changes data accepts only unsafe methods such as POST: use
  `require_POST` or `require_http_methods`.

## Transactions

- Wrap a change that writes several rows in `transaction.atomic()`, so it lands
  whole or not at all.
- Read a row you are about to change with `select_for_update()` inside the
  atomic block when other requests may change it at the same time.
- Send email, queue background jobs and call other services from
  `transaction.on_commit()`, so nothing runs for a change that is rolled back.
- A database error inside an atomic block spoils the rest of that block. Catch
  it outside the block, or around a nested `atomic()`.

## Settings and secrets

- Read `SECRET_KEY`, database passwords, API keys and other per-environment
  values from the environment or a secret store, never from committed code. Fail
  at start-up when one is missing instead of falling back to a default.
- Production runs with `DEBUG = False`, an explicit `ALLOWED_HOSTS`, HTTPS, and
  `SESSION_COOKIE_SECURE` and `CSRF_COOKIE_SECURE` on. After you change
  production settings, run `manage.py check --deploy` against them.
- Read settings through `django.conf.settings`, and change them in tests with
  `override_settings`, never by assigning to them.

## Security defaults

- Keep CSRF protection on. Do not add `csrf_exempt` to a view that a logged-in
  browser can reach.
- Templates escape output. Use `mark_safe`, `|safe` or `autoescape off` only on
  markup you built and escaped yourself, never on user input.
- Check permissions in every view that reads or changes private data:
  `login_required`, `permission_required`, or a check on the object itself.
- Never build SQL, shell commands or file paths from user input by string
  formatting.
- Treat uploaded files as untrusted: check their type and size, store them
  outside the code, and never let the web server execute them.

## Tests

- Run the tests with the project's test command (`commands.test`), whichever
  runner it uses. Tests use the test database the runner creates, never shared
  data.
- Test views through the test client: the status, the redirect, the context or
  response body, and the database state afterwards. Cover the anonymous user,
  the wrong user and the right user.
- Pin the number of queries of a list view or a loop with `assertNumQueries` or
  the runner's equivalent, so an N+1 query fails a test.

## Before you finish

- `manage.py makemigrations --check --dry-run` reports no missing migration.
- Each new migration applies on a copy of realistic data and, when it has a
  reverse, rolls back.
