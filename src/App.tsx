import { BrowserRouter as Router } from "react-router-dom";
import RouterApp from "./router"
function App() {
  return (
    <>
      {/* <Suspense fallback={<PageLoader />}> */}
      <Router>
        <RouterApp />
      </Router>
      {/* </Suspense> */}
    </>
  )
}

export default App
