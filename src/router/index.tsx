import { lazy } from "react";
import * as path from "./path";
import { Route, Routes } from "react-router-dom";

const Login = lazy(() => import("@/views/login/login"));
const Home = lazy(() => import("@/views/Home/home"));
const Report = lazy(() => import("@/views/Report/report"));
const Graph = lazy(() => import("@/views/graph/index"));

function Router() {
    return (
        <>
            <Routes>
                <Route path={path.PARENT_ROUTE} element={<Home />} />
                <Route path={path.LOGIN} element={<Login />} />
                <Route path={path.REPORT} element={<Report />} />   
                <Route path={path.GRAPH} element={<Graph />} />
            </Routes>
        </>
    );
}
export default Router;
