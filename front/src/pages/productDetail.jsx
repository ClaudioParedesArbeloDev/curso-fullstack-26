import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

import { getProduct } from "../api/productos";

function ProductDetail() {
  //el id viene de la URL: /product/:id
  const { id } = useParams();

  //arranca en null porque todavia no lo trajimos
  const [product, setProduct] = useState(null);

  useEffect(() => {
    getProduct(id)
      .then((data) => setProduct(data))
      .catch((error) => console.error(error));
  }, [id]);

  if (!product) return <p className="p-6">Cargando...</p>;

  return (
    <div className="p-6">
      <Link to="/" className="underline">← Volver</Link>

      <div className="flex gap-6 mt-4">
        <img src={product.imagen} alt={product.titulo} className="w-64 object-contain" />
        <div>
          <h1 className="text-2xl font-bold">{product.titulo}</h1>
          <p className="text-xl">${product.precio}</p>
          <p>Categoría: {product.categoria}</p>
          {product.marca && <p>Marca: {product.marca}</p>}
          <p>Stock: {product.stock}</p>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
