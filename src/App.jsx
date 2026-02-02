import Home from "./pages/Home"
import About from "./pages/About"

import{Routes,Route} from "react-router-dom"
import Contact from "./pages/Contact"
import Navbar from "./components/Navbar"
import Details from "./pages/Details"

const App=()=>{

    return(<>
        <div className="container" >
            <Navbar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/details/:id" element={<Details />} />
        </Routes>
        </div>
        </>)
}



export default App