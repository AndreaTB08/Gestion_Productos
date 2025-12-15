import { useState } from 'react'
import ProductForm from './components/ProductForm'
import ProductList from './components/ProductList'

export default function App() {
  const [productos, setProductos] = useState([])
  const [productoEditar, setProductoEditar] = useState(null)

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-2xl font-bold mb-6">Gestión de Productos</h1>

      <ProductForm
        productos={productos}
        setProductos={setProductos}
        productoEditar={productoEditar}
        setProductoEditar={setProductoEditar}
      />

      <ProductList
        productos={productos}
        setProductos={setProductos}
        setProductoEditar={setProductoEditar}
      />
    </div>
  )
}
