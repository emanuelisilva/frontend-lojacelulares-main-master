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
    <div>
      <div>Admin Usuarios</div>
      {usuarios && usuarios.map((usuario) =>
        <div className="admin-usuarios-box">
          <div>Nome: {usuario.nome}</div>
          <div>Email: {usuario.email}</div>
          <div>Idade: {usuario.idade}</div>
          <div>Tipo: {usuario.tipo}</div>
        </div>
      )}
    </div>
  )
}

export default AdminUsuarios