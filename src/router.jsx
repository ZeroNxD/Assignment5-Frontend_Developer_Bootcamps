import { createBrowserRouter } from "react-router-dom"
import Home from "./components/page/Home"
import About from "./components/page/About"
import Layout from "./components/shared/Layout"
import ClubDetail from "./components/page/ClubDetail"
import NotFound from "./components/page/NotFound"
import Club from "./components/page/Club/Club"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/Club",
                element: <Club />
            },
            {
                path: "/Club/:clubId",
                element: <ClubDetail />
            }
        ]
    },
    {
        path: "*",
        element: <NotFound />
    }
])

export default router