import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
//getProducts es la conexion que trae todos los productos y esta alojado en api/productos.js
import { getProducts } from "../api/productos";
import Admin from "./admin";

function Home() {
  //usamos un hook para todos los productos
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState({})
  
  //se ejecuta una sola vez, cuando carga la pagina
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => console.error(error));
  }, []);

  useEffect(()=>{
    const usuario = localStorage.getItem("user");

    if(usuario){
      setUser(JSON.parse(usuario));
    }
  },[])

  
  

 

  return (
    <div className="p-6">
      <header>
        <p>{user.nombre}</p>
        {user.email === "jorge@email.com" && <Link to="/admin">Admin</Link>}
      </header>

      <h1 className="text-2xl font-bold mb-4">Productos</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="border rounded p-3 hover:shadow"
          >
            <img
              src={product.imagen}
              alt={product.titulo}
              className="w-full h-40 object-contain"
            />
            <p className="font-semibold">{product.titulo}</p>
            <p>${product.precio}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Home;
