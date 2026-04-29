import React from "react";

function Button({ name = "buy" }) {
  if (name == "buy") {
    return <button>Button Buy</button>;
  } else {
    return <button>Button Sell</button>;
  }
}

export default Button;
