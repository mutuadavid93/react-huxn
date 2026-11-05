import { FaBeer } from "react-icons/fa";

const IconComponent = () => {
  return (
    <div
      style={{
        border: "1px solid black",
        padding: "10px",
        borderRadius: "10px"
      }}
    >
      <h1>Cheers!</h1>
      <FaBeer style={{ color: "gold", fontSize: "30px" }} />
    </div>
  );
};

export default IconComponent;
