import React, { useState } from "react";
import "./main.css";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

function Login({ isOpen, handleClose, handleLogin }) {
  const [userFeedback, setUserFeedback] = useState({
    show: false,
    message: "",
    success: false,
  });
  const [activeTab, setActiveTab] = useState("login");

  const formikLogin = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string()
        .min(8, "Must be 8 characters or more")
        .required("Required"),
    }),
    onSubmit: (values, { resetForm }) => {
      axios
        .post("http://127.0.0.1:3001/api/login", values)
        .then((response) => {
          setUserFeedback({
            show: true,
            message: response.data.message,
            success: response.data.userExist,
          });
          setTimeout(() => {
            setUserFeedback({ show: false, message: "", success: false });
            if (response.data.userExist) {
              handleClose();
              handleLogin(); 
            }
          }, 2000);
          resetForm();
        })
        .catch((error) => {
          // Assume the error response from your backend includes a message.
          // Adjust the property path as needed based on your actual API response.
          const message = error.response && error.response.data ? error.response.data.message : "An unexpected error occurred";
    
          setUserFeedback({
            show: true,
            message: message, // Use the message from the API response or a fallback message
            success: false, // Since it's an error, success is false
          });
          setTimeout(() => {
            setUserFeedback({ show: false, message: "", success: false });
          }, 2000);
        });
    },
    
  });

  const formikSignup = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      username: Yup.string().required("Required"),
      email: Yup.string().email("Invalid email address").required("Required"),
      password: Yup.string()
        .min(8, "Must be 8 characters or more")
        .required("Required"),
    }),
    onSubmit: (values, { resetForm }) => {
      axios
        .post("http://127.0.0.1:3001/api/signup", values)
        .then((response) => {
          setUserFeedback({
            show: true,
            message: "Signup successful. You can now login.",
            success: true,
          });
          setTimeout(() => {
            setUserFeedback({ show: false, message: "", success: false });
            setActiveTab("login"); // Switch to login tab after successful signup
          }, 2000);
          resetForm();
        })
        .catch((error) => {
          console.log(error);
        });
    },
  });

  if (!isOpen) {
    return null;
  }

  return (
    <div className="loginWrapper">
      {userFeedback.show && (
        <div
          className="popup"
          style={{ background: userFeedback.success ? "#16FF16" : "#ff2828" }}
        >
          {userFeedback.message}
        </div>
      )}
      <div className="btnClose" onClick={handleClose}>
        &times;
      </div>
      <div className="loginContent">
        <div className="d-flex">
          <div className="intro">
            <div className="logo">
             <img src={`${process.env.PUBLIC_URL}/assets/logoWhite.svg`}/>
              <div className="hr"></div>
              <div className="slogan">
                One Stop Solution for all of your needs!
              </div>
            </div>
          </div>
          <div className="formsSection">
            <div className="formHead">Login to your account</div>
            <div className="formContainer">
              <div className="tab-header">
                <div
                  className={`tab-title-login ${
                    activeTab === "login" ? "active-tab" : ""
                  }`}
                  onClick={() => setActiveTab("login")}
                >
                  Login
                </div>
                <div
                  className={`tab-title-login ${
                    activeTab === "signup" ? "active-tab" : ""
                  }`}
                  onClick={() => setActiveTab("signup")}
                >
                  Sign Up
                </div>
              </div>
              <div className="tab-content">
                {activeTab === "login" ? (
                  <form onSubmit={formikLogin.handleSubmit}>
                    <label for="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      onChange={formikLogin.handleChange}
                      onBlur={formikLogin.handleBlur}
                      value={formikLogin.values.email}
                    />
                    <label for="password">Password</label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      onChange={formikLogin.handleChange}
                      onBlur={formikLogin.handleBlur}
                      value={formikLogin.values.password}
                    />
                    {formikLogin.touched.password &&
                    formikLogin.errors.password ? (
                      <div className="error">{formikLogin.errors.password}</div>
                    ) : null}
                    <div className="signBtns">
                      <button className="sign" type="submit">
                        Log In
                      </button>
                    </div>
                  </form>
                ) : (
                  <form onSubmit={formikSignup.handleSubmit}>
                    <label htmlFor="username">Username</label>
                    <input
                      id="username"
                      name="username"
                      type="text"
                      onChange={formikSignup.handleChange}
                      onBlur={formikSignup.handleBlur}
                      value={formikSignup.values.username}
                    />

                    <label for="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      onChange={formikSignup.handleChange}
                      onBlur={formikSignup.handleBlur}
                      value={formikSignup.values.email}
                    />
                    <label for="password">Password</label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      onChange={formikSignup.handleChange}
                      onBlur={formikSignup.handleBlur}
                      value={formikSignup.values.password}
                    />
                    {formikSignup.touched.password &&
                    formikSignup.errors.password ? (
                      <div className="error">
                        {formikSignup.errors.password}
                      </div>
                    ) : null}
                    <div className="signBtns">
                      <button className="sign" type="submit">
                        Sign Up
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
