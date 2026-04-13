import { useState } from "react"
import Menu from "./components/Menu"
import Categorias from "./components/Categorias"
import Dados from "./data/dados"

// obtem todas as categorias do menu adicionando o botao todos

const todasCategorias = ["todos", ...new Set(Dados.map((item)=>item.categoria))]
function App() {
  const [menuItems, setMenuItens] = useState (Dados);
  const [categorias] = useState(todasCategorias);

  return (
    <div className="bg-red-500 min-h-screen text-white font-sans flex flex-col bold">
      <header className="py-12">
        <h1>Cardapio Fiap</h1>
        <div></div>
      </header>
    </div>
  )
}

export default App
