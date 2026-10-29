const JSXRules = () => {
  return (
    <div>
      <h1>JSX Rules</h1>

      <ul>
        <li>
          <p>
            JSX must return a <strong>single parent element.</strong>
          </p>
        </li>
        <li>
          <p>
            JSX elements must be
            <strong>properly closed. Or self-closed.</strong>
          </p>
        </li>
        <li>
          <p>
            JSX attributes are written using <strong>camelCase</strong> ( e.g.
            className instead of class )
          </p>
        </li>
      </ul>
    </div>
  );
};

export default JSXRules;
