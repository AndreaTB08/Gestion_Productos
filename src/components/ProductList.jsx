import { useEffect } from 'react'
import { api } from '../api'
import Swal from 'sweetalert2'

export default function ProductList({
  productos,
  setProductos,
  setProductoEditar
}) {
  useEffect(() => {
    const cargarProductos = async () => {
      const res = await api.get('/products')
      setProductos(res.data.slice(0, 10))
    }
    cargarProductos()
  }, [setProductos])

  const eliminar = async (id) => {
    const confirm = await Swal.fire({
      title: '¿Eliminar producto?',
      icon: 'warning',
      showCancelButton: true
    })

    if (confirm.isConfirmed) {
      setProductos(productos.filter(p => p.id !== id))
      Swal.fire('Eliminado', 'Producto eliminado correctamente', 'success')
    }
  }

  return (
    <div className="bg-white p-4 rounded shadow">
      <table className="w-full">
        <thead>
          <tr className="border-b">
            <th className="text-left p-2">Nombre</th>
            <th className="text-left p-2">Precio</th>
            <th className="text-center p-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map(p => (
            <tr key={p.id} className="border-b">
              <td className="p-2">{p.title}</td>
              <td className="p-2">${p.price}</td>
              <td className="p-2 flex gap-2 justify-center">
                <button
                  onClick={() => setProductoEditar(p)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminar(p.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}