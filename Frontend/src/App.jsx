import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./Pages/Home"
import UpdateModal from "./Components/UpdateModal"
import { TodoProvider } from "./Context/TodoContext"


const App = () => {
    return (

        <TodoProvider>
            <BrowserRouter>
                <Routes>

                    <Route path="/" element={<Home />} />
                    <Route path="/edit/:id" element={<UpdateModal />} />

                </Routes>
            </BrowserRouter>
        </TodoProvider>


    )
}

export default App