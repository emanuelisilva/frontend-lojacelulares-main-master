import { createContext, useContext, useState } from "react";

interface ItemCarrinho {
  _id: string;
  nome: string;
  quantidade: number;
  preco: number;
}

interface CarrinhoContextoType {
  carrinho: ItemCarrinho[];
  setCarrinho: React.Dispatch<React.SetStateAction<ItemCarrinho[]>>;
  limparCarrinho: () => void;
}

const CarrinhoContexto = createContext<CarrinhoContextoType | undefined>(undefined);

export function ProvedorCarrinho({ children }: { children: React.ReactNode }) {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  function limparCarrinho() {
    setCarrinho([]);
  }

  return (
    <CarrinhoContexto.Provider value={{ carrinho, setCarrinho, limparCarrinho }}>
      {children}
    </CarrinhoContexto.Provider>
  );
}

export function usarCarrinho() {
  const contexto = useContext(CarrinhoContexto);
  if (!contexto) {
    throw new Error("usarCarrinho deve ser usado dentro de ProvedorCarrinho.");
  }
  return contexto;
}
