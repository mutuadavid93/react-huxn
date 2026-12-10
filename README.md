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

#### JSX Expressions

- Written inside curly braces. An expression can be any React variable or prop,
  or any other `Javascript Expression`.
- E.g. `{new Date().getFullYear()}` or `{2 + 2}`

### Lists

- JavaScript's `map()` is used.
- A unique `key` attribute is required on the parent element e.g.`ul`

HINT: Unlike in backend languages e.g. PHP, the parent is inside the map() body.

### Props

- HTML element's attributes. Used to pass value(s) from parent component
  to the child component.

- Both attribute's property and value can be anything. i.e. No reserved keywords.

### Snippets

TIP: `rafce` - Generates a React Component Template

### Conditional Rendering

- To dynamically show or hide content or components.

- NOTE: Ternary can also be used to contionally render components.

### Styling

FACT: When CSS Rules are defined as an object and referenced in JSX, we don't
use `double curly braces`. Because it exists in the object.

### State

- Definition: An object to store and manage data that changes over time. It
  affects how a component renders.

- `useState()` is used.

- If the state was updated without using the `setStateVariableName`, it
  won't change on the UI.

- TIP: Updating state by `setting` a new value, causes component re-rendering.
  But updating state directly won't re-render. And is discouraged.

### Hooks

- Definition: `function` react components that can be used 100% inplace of the
  older `class` components.

- State is passed down the component tree using the `props` system. Similarly,
  the `state updating functions`. e.g. `onClickHandler` defined on the
  parent component.

P.S: Start with `Bare HTML Markup` in any React component's logic's arrange
phase. Then refactor into components later.

## Portal

- A react feature that allows a `Child Component` to be rendered outside
  the hierarchy of the parent component.

- Used when creating;
  1. Modals
  2. Tooltips
  3. Dropdown Menus and Megamenus
  4. Toast Messages e.g. 'Copied to clipboard' message.

- NOTE: `createPortal` is from `react-dom` and not from `react` library.

## useEffect

- Allows performing `side effects` in React component.

- E.g. Console logs, Fetching data, Directly updating the DOM.

- Precautions when using `useEffect` Hook;
  - Without an empty array as the second argument, useEffect will execute on
    each component re-render.

  - A conditional statement can't be wrapped around a useEffect Hook. Instead,
    it must be within the useEffect function's body.

  - Passing an empty array, makes the useEffect fire only during `initial render`
    of the component. Any change to the state won't invoke useEffect.

  - If `state` is provided as the array's item, useEffect will execute whenever
    that state changes.
