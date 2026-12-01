import { useState, useEffect } from "react";
import { getProducts, deleteProduct } from "../api/productos"
import { Link } from "react-router-dom";

function Admin () {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProducts()
          .then((data) => setProducts(data))
          .catch((error) => console.error(error));
      }, []);

    const eliminar = async (product) => {
        if(!confirm(`Eliminar "${product.titulo}"?`)) return

        try {
            await deleteProduct(product.id);
            setProducts(products.filter((p) => p.id !== product.id ));
        } catch (error) {
            console.error(error);
        }
    }
    
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Pagina Admin</h1>

        <Link
          to="/admin/new"
          className="bg-amber-700 inline-block text-white py-2 px-4 rounded mb-4"
        >
          Nuevo Producto
        </Link>

        <table className="w-full">
          <thead>
            <tr className="text-left border-b">
              <th>Imagen</th>
              <th>Titulo</th>
              <th>Marca</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b">
                <td>
                  <img
                    src={product.imagen}
                    alt={product.titulo}
                    className="w-16"
                  />
                </td>
                <td>{product.titulo}</td>
                <td>{product.marca}</td>
                <td>{product.precio}</td>
                <td>{product.stock}</td>
                <td>
                  <button
                    onClick={() => eliminar(product)}
                    title="Eliminar"
                    className="hover:cursor-pointer"
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                  <Link to={`/admin/edit/${product.id}`}>
                    <i className="fa-solid fa-pen mx-4"></i>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
}

export default Admin