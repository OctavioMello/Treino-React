import { useState } from "react"

const Pet = ({nome, id, raca, cor, porte}) => {

    const [contador, setContador] = useState(0);

  return (
    <>
    <h2>Pet Shop Mello</h2>
    <h4>Pet: {nome}</h4>
    <h5>Id: {id}</h5>
    <p>Raça: {raca}</p>
    <p>Cor: {cor}</p>
    <p>Porte: {porte}</p>
    <img src="https://www.patasdacasa.com.br/sites/default/files/styles/article_detail_1200/public/2024-03/golden-retriever.jpg.webp?itok=0IEO41h_" alt="" width={700}/>
    <h3>Avalie o atendimento: {contador}</h3>
    <button onClick={()=>setContador(contador+1)}>Aumentar</button>
    <button onClick={()=>setContador(contador-1)}>Diminuir</button>
    </>
  )
}

export default Pet