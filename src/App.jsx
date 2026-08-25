import Loja from "./components/Loja"
import Pet from "./components/Pet"

const App = () => {
  return (
    <>
    <Loja  nome="Nike" endereco="Rua Pedro Campos, 189" cidade="São Paulo" telefone="96552-3631" ></Loja>
    <Pet id="1234" nome="Bob" raca="Golden" cor="Dourado" porte="Médio"></Pet>
    </>
  )
}

export default App