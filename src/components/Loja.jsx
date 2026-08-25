import { useState } from "react"

const Loja = (props) => {

    const [contador, setContador]=useState(0);

  return (
    <>
    <h3>Loja: {props.nome}</h3>
    <p>Endereço: {props.endereco}</p>
    <p>Cidade: {props.cidade}</p>
    <p>Telefone: {props.telefone}</p>
    <img src="https://images.unsplash.com/photo-1637666725970-53822683726a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" width={700}/>
    
    <h3>{contador}</h3>
    <button onClick={()=>setContador(contador+1)}>Aumentar</button>
    <button onClick={()=>setContador(contador-1)}>Diminuir</button>
    </>
  )
}

export default Loja