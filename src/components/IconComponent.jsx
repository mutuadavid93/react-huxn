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
      <FaBeer size={30} style={{ color: "gold" }} />
    </div>
  );
};

export default IconComponent;
