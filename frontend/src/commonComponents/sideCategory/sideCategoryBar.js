import React from "react";
import "./main.css";

function SideCategoryBar(props) {
const data = props.data;
  const formatTitle = (name) => {
    return name
      .replace(/-/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
<>
      <div className="section">
        <div className="sectionTitle">Product Category</div>
        <div className="sectionHr" />
        {data.map((item, index) => (
          <div key={index} className="eachFilter">
            <input type="checkbox"/>
            <div className="eachTitle">{formatTitle(item.name)}</div>
          </div>
        ))}
      </div>
    </>
  );
}

export default SideCategoryBar;
