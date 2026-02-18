import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout";

const Routes = {
    HOME: "/"
}

const router = createBrowserRouter([
    {
        path: Routes.HOME,
        element: <Layout /> 
}
])

export default router
