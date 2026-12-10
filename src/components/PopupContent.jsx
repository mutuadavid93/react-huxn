import { createPortal } from "react-dom";

const PopupContent = ({ copied }) => {
  const style = {
    position: "absolute",
    bottom: "0",
    padding: "10px",
    insetInline: "0",
    backgroundColor: "hotpink",
    border: "1px solid green",
    color: "white",
    marginTop: "10px",
    boxShadow: "0 4px 10px 10px rgba(0, 0, 0, 0.1)"
  };

  return createPortal(
    <section>
      {copied && <div style={style}>Copied to clipboard!</div>}
    </section>,
    document.querySelector("#popup-content")
  );
};

export default PopupContent;
