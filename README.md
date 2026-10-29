## React Refresher

### Components

- Huge components are allowed. But can be split further to individual nested
  components. The former is merely taste preference.

FACT:`App.jsx` is the `<main></main>` of our Application. All `components` must
be imported into App.jsx

### JSX

- Each component must return some `JSX`.

Why JSX:

- JSX syntax removes redundancy, cuts on the boiler plate, and avoids nesting
  hell of objects.

#### JSX Rules

- Each component can only return `1 parent element`. Not siblings as parents.
- All HTML tags inside JSX, must be closed. Self-closing tags are `OK`.
- Default HTML `class` attribute is swapped for `className`.
- Use `htmlFor` attribute Vs the native `for` attribute in label elements.

### Snippets

TIP: `rafce` - Generates a React Component Template
