"use client";

import { FC, useState } from "react";

const DemoFormComponent: FC = () => {
  const [value, setValue] = useState("");
  const [response, setResponse] = useState("");

  const handleChange = event => {
    const newValue = event.target.value;
    setValue(newValue);
    setResponse("");
  };

  const onSubmit = async () => {
    try {
      const response = await fetch("api/hello", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: value }),
      });
      const data = await response.text();
      setResponse(data);
    } catch (error) {
      console.error("Error try again!", error);
    }
  };

  return (
    <div>
      <input className="bg-white text-black" value={value} onChange={handleChange} />
      <button className="px-3 py-1 bg-white text-black" onClick={onSubmit}>
        Submit
      </button>
      <div className="text-red-500">{response}</div>
    </div>
  );
};

export default DemoFormComponent;
