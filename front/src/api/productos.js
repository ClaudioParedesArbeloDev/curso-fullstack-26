import axios from 'axios'

const api = axios.create({
    baseURL:import.meta.env.VITE_API_URL || 'http://localhost:8080/api'
})

export const getProducts = () => api.get('/products')
                    .then((res) => res.data);

export const getProduct = (id) => api.get(`/products/${id}`)
                    .then((res) => res.data);

export const createProduct = (product) => api.post(`/products`, product)
                    .then((res)=> res.data);

export const updateProduct = (id, product) => api.put(`/products/${id}`, product)
                    .then((res) => res.data);
            
export const deleteProduct = (id) => api.delete(`/products/${id}`)
                    .then(() => null);

                    