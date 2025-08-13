import React from 'react'
import {Link} from 'react-router-dom'
export const ProductList = () => {
  return (
    <div>ProductList
        <Link to="/">Home</Link>
        <Link to="/AddProduct">AddProduct</Link>
        <Link to="/ProductDetall">ProductDetall</Link>
    </div>
  )
}
export default ProductList;