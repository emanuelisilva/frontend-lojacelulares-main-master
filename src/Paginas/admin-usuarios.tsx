import { useEffect, useState } from "react"
import api from "../Api/api"

interface UsuarioType {
  _id: string,
  nome: string,
  email: string,
  idade: number,
  tipo: string,
}

function AdminUsuarios() {
  const [usuarios, setUsuarios] = useState<UsuarioType[]>()
  async function excluirUsuario(id: string) {
    if (!confirm("Tem certeza que deseja excluir este usuário?")) return;
    try {
      await api.delete(`/usuarios/${id}`)
      carregarUsuarios()
    } catch (error) {
      console.error("Erro ao excluir usuário:", error)
    }
  }
  useEffect(() => {
    carregarUsuarios()
  }, [])
  async function carregarUsuarios() {
    try {
      const response = await api.get("/usuarios")
      console.log("Usuários carregados:", response.data)
      setUsuarios(response.data)
    } catch (error) {
      console.error("Erro ao carregar usuários:", error)
    }
  }
  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Admin Usuários</h2>
      {usuarios && usuarios.map((usuario) =>
        <div key={usuario._id} className="p-3 border rounded shadow-sm mb-3">
          <div><strong>Nome:</strong> {usuario.nome}</div>
          <div><strong>Email:</strong> {usuario.email}</div>
          <div><strong>Idade:</strong> {usuario.idade}</div>
          <div><strong>Tipo:</strong> {usuario.tipo}</div>
          <button 
            onClick={() => excluirUsuario(usuario._id)}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 mt-2"
          >
            Excluir
          </button>
        </div>
      )}
    </div>
  )
}

export default AdminUsuarios