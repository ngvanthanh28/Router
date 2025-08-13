import logo from './logo.svg';
import './App.css';
import { Routes, Route } from "react-router-dom";
import Home from './component/Home';
import AddProduct from './component/AddProduct';
import ProductDetall from './component/ProductDetall';
import ProductList from './component/ProductList';
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/AddProduct' element={<AddProduct />}></Route>
        <Route path='/ProductDetall' element={<ProductDetall />}></Route>
        <Route path='/ProductList' element={<ProductList />}></Route>
      </Routes>
    </div>
  );
}

export default App;
