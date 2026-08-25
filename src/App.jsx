import Loja from "./components/Loja"
import Treino from "./components/Treino"
import Pet from "./components/Pet"
import Contato from "./components/Contato"

const App = () => {
  return (
    <>
    <Loja  nome="Nike" endereco="Rua Pedro Campos, 189" cidade="São Paulo" telefone="96552-3631" ></Loja>
    <Treino></Treino>
    <Pet></Pet>
    <Contato></Contato>
    </>
  )
}

export default App