import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from "react-router-dom";
import Badge from "react-bootstrap/Badge";
import Modal from '../Modal';
import Cart from '../Screen/Cart';
import { useCart } from './ContextReducer';

export default function Navbar() {
  const [cartView, setCartView] = useState(false);
  let data = useCart();
  const navigate = useNavigate();
  const location = useLocation(); // Get current path

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    navigate("/login");
  };

  // Function to handle button click and update active button
  const getActiveClass = (path) => {
    return location.pathname === path ? 'active' : ''; // Check if the current path matches the button's path
  };

  return (
    <div className='cas'>
      <nav className="navbar navbar-expand-lg navbar-dark bg-success">
        <div className="container-fluid">
          <Link className="navbar-brand fs-1 fst-italic fw-bold" to="/">TastyHeaven</Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2">
              <li className="nav-item">
                <Link
                  className={`nav-link fw-bold ${getActiveClass('/')}`}
                  aria-current="page"
                  to="/"
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={`nav-link fw-bold ${getActiveClass('/products')}`}
                  aria-current="page"
                  to="/products"
                >
                  Products
                </Link>
              </li>
              {
                (localStorage.getItem("authToken")) ? 
                  <Link
                    className={`nav-link fw-bold my-order ${getActiveClass('/myOrder')}`}
                    aria-current="page"
                    to="/myOrder"
                  >
                    My Orders
                  </Link> : ""
              }
            </ul>

            {
              (!localStorage.getItem("authToken")) ?
                (<div className='d-flex'>
                  <Link className="btn bg-white text-success mx-1 fw-bold fst-italic" to="/login">Login</Link>
                  <Link className="btn bg-white text-success mx-1 fw-bold fst-italic " to="/creatuser">SignUp</Link>
                </div>)
                :
                (
                  <div>
                    <div className="btn bg-white text-success mx-1 fw-bold fst-italic" onClick={() => { setCartView(true) }}>My Cart {" "}
                      <Badge pill bg="danger">{data.length} </Badge>
                    </div>
                    {cartView ? <Modal onClose={() => setCartView(false)}><Cart /></Modal> : null}

                    <div className="btn bg-white text-danger mx-1 fw-bold fst-italic" onClick={handleLogout} >Logout</div>
                  </div>
                )
            }
          </div>
        </div>
      </nav>
    </div>
  );
}
