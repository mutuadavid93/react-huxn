import Greet from "./components/Greet";
import Add from "./components/Add";

import JSXExpressions from "./components/JSXExpressions";
import ProductInfo from "./components/ProductInfo";

const App = () => {
  return (
    <div>
      <JSXExpressions />
      <ProductInfo />
    </div>
  );
};

// Export to be used in other places in the project
export default App;
