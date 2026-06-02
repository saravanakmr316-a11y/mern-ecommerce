import Appbar from './components/Appbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CartProvider from './context/CartContext';
import ProductAdd from './components/ProductAdd';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './components/Login';
import Register from './components/Register';
import { Box } from '@mui/material';
import Footer from './components/Footer';
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const App = () => {

  return (
     <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
      }}
    >
      <Box
      sx={{flex:1}}>
          <CartProvider>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        <Route path='/Dashboard' element={<ProtectedRoute><Appbar/></ProtectedRoute>}/>
        <Route path='/productadd' element={<ProductAdd/>}/>
      </Routes>
    </BrowserRouter>
    </CartProvider>

      </Box>
      <ToastContainer position="bottom-left" autoClose={3000} />
      <Footer/>
    </Box>
      
    
    
  );
};

export default App;
