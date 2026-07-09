import { Outlet } from "react-router"
import { Container} from "@mui/material"
import Footer from "./Footer"
import Header from "./Header"

function App() {

  return (
    <>
      <Header />
      <Container maxWidth="md">
      <main style={{padding: '3em 0'}}>
        <Outlet />
      </main>
      <Footer />
      </Container>
    </>
  )
}

export default App
