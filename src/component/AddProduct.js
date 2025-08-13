import React from 'react'
import {Link} from 'react-router-dom'
export const AddProduct = () => {
  return (
    <div>AddProduct
        <Link to="/">Home</Link>
        <Link to="/ProductList">ProductList</Link>
        <Link to="/ProductDetall">ProductDetall</Link>
    </div>
  )
}
export default AddProduct;