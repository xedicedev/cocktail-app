import { createBrowserRouter, Navigate } from "react-router";
import App from "../component/App"
import Contact from "../component/Contact"
import Main from "../component/Main"
import Error from "../component/Error";


const router = createBrowserRouter([
  { path: "/", element: <App /> , children: [
    {path: "/", element: <Navigate to="/main" />},
    {path: "/main", element: <Main />, children: [
      { path: ":id", element: <Main />}
    ] },
    {path: "/contact", element: <Contact /> },
    {path: "*", element: <Error /> },
  ]}
])

export default router
