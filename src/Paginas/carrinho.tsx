import { useEffect, useState } from "react";
import api from "../Api/api";
import { Link } from "react-router-dom";
interface ItemCarrinho {
  _id?: string;
  produtoId: string;
  quantidade: number;
  precoUnitario: number;
  nome: string;
}

interface Carrinho {
  usuarioId: string;
  itens: ItemCarrinho[];
  dataAtualizacao: Date;
  total: number;
}

export default function Carrinho() {
  const [carrinho, setCarrinho] = useState<Carrinho>();

  useEffect(() => { carregar(); }, []);

  const carregar = async () => {
    try {
      const res = await api.get(`/carrinho`);
      const lista: Carrinho = res.data || [];
      setCarrinho(lista);
    } catch (err) {
      console.error(err);
    }
  };
  
 function removerCarrinho() {
    if (!confirm("Remover todo o carrinho?")) return;
    try {
      api.delete(`/carrinho/`)
        .then(() => {
          setCarrinho({ usuarioId: '', itens: [], dataAtualizacao: new Date(), total: 0 });
        }
        )
    } catch (err) {
      console.error(err);
      alert("Erro ao remover o carrinho.");
    }
  }

  const remover = async (idProduto: string) => {
    if (!confirm("Remover este item do carrinho?")) return;
    try {

      const resposta = await api.delete(`/carrinho/${idProduto}`);
      const novoCarrinho: Carrinho = resposta.data;
      setCarrinho(novoCarrinho);

    } catch (err) {
      console.error(err);
      alert("Erro ao remover item do carrinho.");
    }
  };

  return (
    <>
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold mb-4">Carrinho de Compras</h2>
        {carrinho?.itens.length === 0 ? (
          <p>Seu carrinho está vazio.</p>
        ) : (
          <div>
            <ul className="space-y-3">
              {carrinho?.itens.map(item => (
                <li key={item.produtoId} className="p-3 border rounded flex justify-between items-center shadow-sm">
                  <div>
                    <span className="font-semibold">{item.nome}</span>
                    <span className="mx-2">|</span>
                    <span>Qtd: {item.quantidade || 1}</span>
                    <span className="mx-2">|</span>
                    <span className="font-medium">R$ {(item.precoUnitario || 0).toFixed(2).replace('.', ',')}</span>
                  </div>
                  <button
                    onClick={() => remover(item.produtoId)}
                    aria-label={`Remover ${item.nome}`}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Remover
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-6 text-right">
              <h3 className="text-xl font-bold">Total: R$ {carrinho?.total.toFixed(2).replace('.', ',')}</h3>
            </div>
          </div>
        )}
      </div>

      <div className="container mx-auto p-4 flex justify-end gap-2">
        <button
          onClick={() => removerCarrinho()}
          aria-label={`Remover Carrinho `}
          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Remover Carrinho
        </button>
        <Link to="/cartao" className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">Cartão</Link>
      </div>
    </>
  );

}
/////////////////// jessica