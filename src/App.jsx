import LazyLoader from "./components/lazy-loading/LazyLoader";
import NonLazyLoader from "./components/lazy-loading/NonLazyLoader";

const App = () => {
  return (
    <div>
      <NonLazyLoader />
      {/* <LazyLoader /> */}
    </div>
  );
};

export default App;
