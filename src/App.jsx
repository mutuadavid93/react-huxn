import Greet from "./components/Greet";
import Add from "./components/Add";

import Header from "./components/Header";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div>
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
};

// Export to be used in other places in the project
export default App;
