import React, { useState } from "react";
import "./main.css";
import Login from "../Login/login";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";

function Header() {

  const [isOpen, setIsOpen] = useState(false);
  const [islogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const togglePopup = () => {
    setIsOpen(!isOpen);
  };

  const handleLogin = () => {
    setIsLogin(true);
    togglePopup();
  }

  const formik = useFormik({
    initialValues: {
      search: '',
    },
    onSubmit: values => {
      // Redirecting to /category/{search_term}
      navigate(`/category/${values.search}`);
    },
  });

  return (
    <>
      <div className="header">
        <nav className="navbar navbar-expand-lg bg-body-tertiary">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              <img className="logo" src={`${process.env.PUBLIC_URL}/logo.svg`} alt="" />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarTogglerDemo02"
              aria-controls="navbarTogglerDemo02"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link" href="/category/all">
                    Categories
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/brands/all">Brands</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="/">Pages+</a>
                </li>
              </ul>
              <div className="searchBar">
              <form className="d-flex" onSubmit={formik.handleSubmit} role="search">
                  <input
                    className="form-control me-2"
                    type="search"
                    name="search"
                    placeholder="Start search here .."
                    aria-label="Search"
                    onChange={formik.handleChange}
                    value={formik.values.search}
                  />
                  <button className="btn btn-outline-success sub" type="submit">
                    Search
                  </button>
                </form>
              </div>
              { !islogin ? <button className="loginbtn" onClick={togglePopup}>Login</button> :
              <div></div>
              }
              
            </div>
          </div>
        </nav>

        <Login isOpen={isOpen} handleClose={togglePopup} handleLogin={handleLogin} >
        <button onClick={togglePopup}>Close</button>
      </Login>


      </div>
    </>
  );
}

export default Header;
