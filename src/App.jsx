import { BrowserRouter, Routes,Route } from "react-router-dom"
import home from './pages/home';
import detalhes from './pages/detalhes';
import cadastro from './pages/cadastro';
function App(){
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<home/>} />
      <Route path="/animais/:id" element={<Detalhes/>} />
      <Route path="/novo" element={<Cadastro/>} />
    </Routes>
    </BrowserRouter>
  )
}
export default App;