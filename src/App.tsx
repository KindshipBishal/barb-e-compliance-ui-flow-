import { BrowserRouter as Router } from "react-router-dom";
import RouterApp from "./router"
import { Suspense } from "react";
import Loader from "./components/molecules/loader";
function App() {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Router>
          <RouterApp />
        </Router>
      </Suspense>
    </>
  )
}

export default App
