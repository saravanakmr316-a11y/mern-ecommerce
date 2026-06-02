import { createContext, useState, useEffect, useCallback } from "react";
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [product, setProduct] = useState([]);
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };
  const fetchProducts = useCallback(async () => {
    try {
      const res = await axios.get("https://mern-ecommerce-api-1.vercel.app/api/products");
      setProduct(res.data);
    } catch (err) {
      console.error("Fetch Error:", err.response || err.message || err);
    }
  }, []);
  useEffect(() => {
    if (user) {
      fetchProducts();
    }

  }, [user, fetchProducts]);
  const handleDelete = async (id) => {
    try {
      if (user?.role?.toLowerCase() !== "admin") {
        alert("not authorized");
        return;
      }
      console.log("Deleting product ID:", id);

      const res = await axios.delete(`/api/products/${id}`, {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      });
      fetchProducts();
      console.log("Delete response:", res.data);

      setProduct((prev) => prev.filter((item) => item._id !== id));

    }
    catch (err) {
      console.error("Delete Error:", err);
      console.error("Delete Error Response:", err.response);
      // console.error(err.response || err.message || err);
      // alert("Delete Failed" +(err.response?.data?.message || err.message));
    }

  }

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, handleDelete, product, fetchProducts, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
