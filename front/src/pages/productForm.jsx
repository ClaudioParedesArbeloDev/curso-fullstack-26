import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

import { getProduct, updateProduct, createProduct } from "../api/productos";



const formVacio = {
    titulo: "",
    precio: "",
    imagen: "",
    stock: "",
    categoria: "",
    marca: "",
    proveedor: "",
};


function ProductForm() {

    const { id } = useParams();

    const [form, setForm] = useState(formVacio);

    const navigate = useNavigate();

    useEffect(()=>{
        if(!id) return;
        getProduct(id)
        .then ((data) => 
            setForm({
                titulo: data.titulo,
                precio: data.precio,
                imagen: data.imagen,
                stock: data.stock,
                categoria: data.categoria,
                marca: data.marca ?? "",
                proveedor: data.proveedor ?? "",
            })
        )
        .catch((error) => console.error(error))
    }, [id])

    const handleChange = (e) => {
       setForm({ ...form, [e.target.name]: e.target.value})
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if(id) {
                await updateProduct(id, form)
            } else {
                await createProduct(form)
            }
            navigate("/admin")
        } catch (error) {
            console.error(error)
        }
    }

    const inputClass = "border rounded p-2 w-full"

    return (
      <div className="p-6">
        <h1 className="font-bold text-2xl mb-6">
          {id ? "Editar Producto" : "Nuevo Producto"}
        </h1>
        <div className="flex w-full justify-center">
          <form onSubmit={handleSubmit} className="flex flex-col gap-1 w-1/3 mx-10">
            <input
              onChange={handleChange}
              name="titulo"
              placeholder="Titulo..."
              value={form.titulo}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="precio"
              type="number"
              step="0.01"
              placeholder="Precio..."
              value={form.precio}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="imagen"
              placeholder="URL de la imagen"
              value={form.imagen}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="stock"
              type="number"
              placeholder="Stock..."
              value={form.stock}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="categoria"
              placeholder="Categoria..."
              value={form.categoria}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="marca"
              placeholder="Marca..."
              value={form.marca}
              className={inputClass}
            />
            <input
              onChange={handleChange}
              name="proveedor"
              placeholder="Proveedor..."
              value={form.proveedor}
              className={inputClass}
            />

            <button
              type="submit"
              className="bg-amber-600 text-white px-4 py-2 rounded"
            >
              {id ? "Guardar cambios" : "Crear Producto"}
            </button>
          </form>
          <img src={form.imagen} alt={form.titulo} className="w-60"/>
        </div>
      </div>
    );
}

export default ProductForm