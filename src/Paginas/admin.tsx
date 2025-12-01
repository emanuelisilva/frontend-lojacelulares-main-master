import { useState } from "react"
import api from "../Api/api"

type ProdutoType = {
  _id: string,
  nome: string,
  preco: number,
  urlfoto: string,
  descricao: string
}
export default function Admin() {
     const [produtos, setProdutos] = useState<ProdutoType[]>([])
    function handleForm(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        const form = event.currentTarget
        const formData = new FormData(form)
        const data = {
            nome: formData.get('nome') as string,
            preco: Number(formData.get('preco')),
            urlfoto: formData.get('urlfoto') as string,
            descricao: formData.get('descricao') as string
        }
        api.post("/produtos", data)
            .then((response) => setProdutos([...produtos, response.data]))
            .catch((error) => {
                console.error('Error posting data:', error)
                alert('Error posting data:' + error?.mensagem)
            })
        form.reset()
    }
    return (
        <>
            <div>Cadastro de Produtos</div>
            <form onSubmit={handleForm}>
                <input type="text" name="nome" placeholder="Nome" />
                <input type="number" name="preco" placeholder="Preço" />
                <input type="text" name="urlfoto" placeholder="URL da Foto" />
                <input type="text" name="descricao" placeholder="Descrição" />
                <button type="submit">Cadastrar</button>
            </form>
        </>
    );
}