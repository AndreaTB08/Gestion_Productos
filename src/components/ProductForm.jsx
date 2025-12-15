import { useEffect, useState } from 'react'
import Swal from 'sweetalert2'

export default function ProductForm({
  productos,
  setProductos,
  productoEditar,
  setProductoEditar
}) {
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')

  useEffect(() => {
    if (productoEditar) {
      setNombre(productoEditar.title)
      setPrecio(productoEditar.price)
    }
  }, [productoEditar])

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!nombre.trim() || !precio) {
      Swal.fire('Error', 'Todos los campos son obligatorios', 'error')
      return
    }

    if (productoEditar) {
      // UPDATE REAL (en estado)
      const productosActualizados = productos.map(p =>
        p.id === productoEditar.id
          ? { ...p, title: nombre, price: Number(precio) }
          : p
      )

      setProductos(productosActualizados)
      setProductoEditar(null)

      Swal.fire('Actualizado', 'Producto editado correctamente', 'success')
    } else {
      // CREATE SIMULADO
      const nuevoProducto = {
        id: Date.now(),
        title: nombre,
        price: Number(precio)
      }

      setProductos([nuevoProducto, ...productos])

      Swal.fire('Creado', 'Producto creado correctamente', 'success')
    }

    setNombre('')
    setPrecio('')
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
          className="border p-2 w-full"
        />

        <button className="bg-blue-600 text-white px-4 rounded">
          {productoEditar ? 'Actualizar' : 'Guardar'}
        </button>
      </div>
    </form>
  )
}