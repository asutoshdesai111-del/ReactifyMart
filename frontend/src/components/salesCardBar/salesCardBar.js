import React from "react";
import Sale from "../../commonComponents/saleCard/sale";

function SalesCardBar() {
  const back = {
    start: "#F6742B",
    end: "#F5DDB9",
  };

  const back1 = {
    start: "#FE5CC7",
    end: "#FFB8E7",
  };
  return (
    <>
      <div className="container">
        <div className="mt-5 mb-5">
          <div className="d-flex">
            <Sale
              tag="New Style"
              title="Get 65% Offer & Make New Fusion."
              background={back}
              img="act1"
            />
            <Sale
              tag="Mega Offers"
              title="Make your New Style with Our Products"
              background={back1}
              img="act2"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default SalesCardBar;
