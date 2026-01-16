import React from "react";
import "./main.css";

function Footer() {
  return (
    <>
      <div className="footerTop">
        <div className="container">
          <div className="mainBox">
            <div className="row">
              <div className="col-md-3">
                <div className="item">
                  <div className="icons pr-5">
                    <img className="icon" src={`${process.env.PUBLIC_URL}/assets/footIcons/free.svg`} alt="" />
                  </div>
                  <div className="tags">
                    <div className="tagsHead">Free Shipping</div>
                    <div className="tagsDesc">
                      We are offering free shipping to all our customers
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="item">
                  <div className="icons pr-5">
                    <img className="icon" src={`${process.env.PUBLIC_URL}/assets/footIcons/return.svg`} alt=""/>
                  </div>
                  <div className="tags">
                    <div className="tagsHead">Return Policy</div>
                    <div className="tagsDesc">
                      24 Hours return policy available on every product
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="item">
                  <div className="icons pr-5">
                    <img className="icon" src={`${process.env.PUBLIC_URL}/assets/footIcons/best.svg`} alt=""/>
                  </div>
                  <div className="tags">
                    <div className="tagsHead">Best Quality</div>
                    <div className="tagsDesc">
                      Best quality produts available on every range
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="item">
                  <div className="icons pr-5">
                    <img className="icon" src={`${process.env.PUBLIC_URL}/assets/footIcons/secure.svg`} alt=""/>
                  </div>
                  <div className="tags">
                    <div className="tagsHead">Secured Payment</div>
                    <div className="tagsDesc">
                      Secured Payment without any hesitation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footerBottom">
        <div className="container-fluid bottom">
          <div className="footLogo">
            <img src={`${process.env.PUBLIC_URL}/assets/logoWhite.svg`} alt=""/>
          </div>
          <div className="mainFoot">
            <div className="row mt-3">
              <div className="col-md-9 ">
                <div className="row">
                  <div className="col-md-3 col-lg-3">
                    <div className="mainFootDescTag">Delivery and return</div>
                    <div className="mainFootDescTag">Contact Us</div>
                    <div className="mainFootDescTag">Flash Sale</div>
                    <div className="mainFootHeadTag mt-3">Social</div>
                    <div className="mainFootDescTag">Facebook</div>
                    <div className="mainFootDescTag">Instagram</div>
                    <div className="mainFootDescTag">Twitter</div>
                  </div>
                  <div className="col-md-3 col-lg-3">
                    <div className="mainFootHeadTag">Important Links</div>
                    <div className="mainFootDescTag">About Us</div>
                    <div className="mainFootDescTag">Privacy Policy</div>
                    <div className="mainFootDescTag">FAQ</div>
                    <div className="mainFootDescTag">Terms of use</div>
                  </div>

                  <div className="col-md-3 col-lg-3">
                    <div className="mainFootHeadTag">General Links</div>
                    <div className="mainFootDescTag">Blogs</div>
                    <div className="mainFootDescTag">Support</div>
                    <div className="mainFootDescTag">Shop</div>
                    <div className="mainFootDescTag">Best Deals</div>
                  </div>
                  <div className="col-md-3 col-lg-3">
                    <div className="mainFootHeadTag">Terms</div>
                    <div className="mainFootDescTag">Terms and Conditions</div>
                    <div className="mainFootDescTag">Privacy Policy</div>
                    <div className="mainFootDescTag">Cancellation Policy</div>
                  </div>
                </div>
              </div>
              <div className="col-md-3">
                <div className="d-flex">
                  <div className="horizontalBar"></div>
                  <div>
                    <div className="mainFootHeadTag">Contact Info</div>
                    <div className="conItem">
                      <div className="conIcon">
                        <img src={`${process.env.PUBLIC_URL}/assets/contactIcons/location.svg`}  alt=""/>
                      </div>
                      <div className="mainFootDescTag">
                        245 W 44th St, New York, NY 10036, United States
                      </div>
                    </div>
                    <div className="conItem">
                      <div className="conIcon">
                        <img src={`${process.env.PUBLIC_URL}/assets/contactIcons/email.svg`} alt=""/>
                      </div>
                      <div className="mainFootDescTag">Demo@test.com</div>
                    </div>
                    <div className="conItem">
                      <div className="conIcon">
                        <img src={`${process.env.PUBLIC_URL}/assets/contactIcons/call.svg`} alt=""/>
                      </div>
                      <div className="mainFootDescTag">12066578001</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="verticalBar"></div>

            <div className="footNote">
              <div className="endNote">
                © Copyright 2022 Asutosh Desai All Rights Reserved.
              </div>
              <div className="endNote">Developed By : Asutosh Desai</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Footer;