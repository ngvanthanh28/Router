import React from 'react'
import {Link} from 'react-router-dom';
export const Home = () => {
  return (
    <div>Home
        <Link to="/AddProduct">AddProduct</Link>
        <Link to="/ProductList">ProductList</Link>
        <Link to="/ProductDetall">ProductDetall</Link>
    </div>
  )
}
export default Home;