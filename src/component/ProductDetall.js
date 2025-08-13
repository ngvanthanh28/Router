import React from 'react'
import {Link} from 'react-router-dom'
export const ProductDetall = () => {
  return (
    <div>ProductDetall
        <Link to="/">Home</Link>
        <Link to="/ProductList">ProductList</Link>
        <Link to="/AddProduct">AddProduct</Link>
    </div>
  )
}
export default ProductDetall;