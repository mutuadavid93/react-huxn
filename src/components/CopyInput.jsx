import { useState } from "react";
import PopupContent from "./PopupContent";

const CopyInput = () => {
  const [inputValue, setInputValue] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(inputValue).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 5000);
    });
  };

  return (
    <div style={{ display: "flex", gap: "10px", paddingBlock: "10px" }}>
      <input
        type="text"
        value={inputValue}
        placeholder="Enter text to copy"
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleCopy}>Copy</button>
      {copied && <p>Copied!</p>}

      <PopupContent copied={copied} />
    </div>
  );
};

export default CopyInput;
