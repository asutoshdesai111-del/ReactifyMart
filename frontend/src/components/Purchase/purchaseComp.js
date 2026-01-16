import React, { useState } from "react";
import "./main.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import ProductDescription from "../productDescription/productDescription";
import axios from "axios";
import PopUp from "../../commonComponents/popup/popup";

function PurchaseComp(props) {
  const curProduct = props.currentProduct;
  const price = curProduct.price;
  const shipping = (price * 5) / 100;
  const discount = curProduct.discount;
  const total = (price + shipping - discount).toFixed(2);

const [isPopupVisible, setIsPopupVisible] = useState(false);
const [popupMessage, setPopupMessage] = useState('');

  const handelClick = () => {
    alert("Invalid Code");
  };

  const initialValues = {
    name: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  };

  const validationSchema = Yup.object({
    name: Yup.string().required("Required"),
    address: Yup.string().required("Required"),
    city: Yup.string().required("Required"),
    postalCode: Yup.string().required("Required"),
    country: Yup.string().required("Required"),
  });

  const handleSubmit = (values, { resetForm }) => {
    const data = {
      ordName: values.name,
      ordAddress: values.address,
      ordCity: values.city,
      ordPostalCode: values.postalCode,
      country: values.country,
      prPrice: total,
    }
      axios
      .post("http://127.0.0.1:3001/api/create-order", data)
      .then(response => {
        setPopupMessage('Order placed successfully!');
        setIsPopupVisible(true); 
        setTimeout(()=>{
          setIsPopupVisible(false);
          resetForm();
        },5000)
        
      })
      .catch(error => {
        console.error('Error posting data with headers:', error);
        setPopupMessage('Failed to place the order. Please try again.');
        setIsPopupVisible(true); // Show the pop-up with error message
      });

  };

  return (
    <>
      <div className="container">
      {isPopupVisible && <PopUp message={popupMessage} onClose={() => setIsPopupVisible(false)} />}
        <div className="orderWrapper">
          <div className="row">
            <div className="col-md-8">
              <div className="summaryBox">
                <div className="summaryTitle">Delivery Details</div>
                <hr className="hr" />

                <div className="form-container">
                  <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                  >
                    {({ isSubmitting }) => (
                      <Form>
                        <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="name">Name</label>
                              <Field type="text" name="name" />
                              <ErrorMessage
                                name="name"
                                component="div"
                                className="field-error"
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="address">Address</label>
                              <Field type="text" name="address" />
                              <ErrorMessage
                                name="address"
                                component="div"
                                className="field-error"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="row">
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="city">City</label>
                              <Field type="text" name="city" />
                              <ErrorMessage
                                name="city"
                                component="div"
                                className="field-error"
                              />
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="form-group">
                              <label htmlFor="postalCode">Postal Code</label>
                              <Field type="text" name="postalCode" />
                              <ErrorMessage
                                name="postalCode"
                                component="div"
                                className="field-error"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="form-group">
                          <label htmlFor="country">Country</label>
                          <Field as="select" name="country">
                            <option value="">Select a country</option>
                            <option value="IN">India</option>
                            <option value="US">United States</option>
                            <option value="CA">Canada</option>
                            <option value="UK">United Kingdom</option>
                            {/* Add other countries as needed */}
                          </Field>
                          <ErrorMessage
                            name="country"
                            component="div"
                            className="field-error"
                          />
                        </div>

                        <button className="orderBtn" type="submit" disabled={isSubmitting}>
                          Submit
                        </button>
                      </Form>
                    )}
                  </Formik>
                </div>

                {curProduct && (
                  <ProductDescription
                    padding="0"
                    bgColor="#FFFFFF"
                    pageData={curProduct}
                  />
                )}
              </div>
            </div>
            <div className="col-md-4">
              <div className="summaryBox">
                <div className="summaryTitle">Order Summary</div>
                <hr className="hr" />
                <div className="productShort"></div>
                <div className="coupon">
                  <input
                    className="inputBar"
                    type="text"
                    placeholder="Enter Coupon Code Here .."
                  ></input>

                  <div className="applyBtn" onClick={handelClick}>
                    Apply Code
                  </div>
                </div>
                <div className="applySlogan">
                  [Apply the Coupon Code to get instant discount]
                </div>
                <div className="pricing">
                  <div className="d-flex justify-content-between">
                    <p className="para">SubTotal</p>
                    <p className="para">{price}</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p className="para">Shipping Cost</p>
                    <p className="para">{shipping}</p>
                  </div>
                  <div className="d-flex justify-content-between">
                    <p className="para">Discount</p>
                    <p className="para">{discount}</p>
                  </div>
                </div>
                <hr className="hr" />
                <div className="grandTotal d-flex justify-content-between">
                  <p>Total</p>
                  <p>{total}</p>
                </div>
              </div>
              <div className="paymentOption">
                <div className="summaryTitle">Payment Options</div>
                <hr className="hr" />
                <div className="cash">* Cash On Delivery Available</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PurchaseComp;
