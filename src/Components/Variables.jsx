import React, { useState } from "react";

const Variables = () => {
  const [username, setusername] = useState("Moe");

  const [userObject, setuserObject] = useState({
    name: "Kolade",
    class: "React",
    gender: "Male",
  });

  const [allUsers, setallUsers] = useState([]);

  const [Text, setText] = useState("");
  const [Text2, setText2] = useState("");
  const [display, setdisplay] = useState();

  let name = "Kolade";
  const userDetails = { name: "Kola", class: "React" };
  const userArray = [
    { name: "Kola", class: "React" },
    { name: "Moe", class: "Node" },
    { name: "JJ", class: "TypeScript" },
  ];
  const change = () => {
    name = "Awoleye";
    console.log(name);
    setusername("Kola");
  };
  const handleInputChange = (e) => {
    setText(e.target.value);
  };
  const handleSave = () => {
    const userInfo = {
      email: Text,
      password: Text2,
    };
    setallUsers([...allUsers, userInfo]);
    console.log(userInfo);
  };
  return (
    <div>
      <input type="text" onChange={handleInputChange} />
      <input type="text" onChange={(e) => setText2(e.target.value)} />
      <p>{display}</p>

      <button onClick={handleSave}>Save</button>
      {allUsers.map((user, index) => {
        return (
          <>
            <div>
              <h1>{user.email}</h1>
              <h3>{user.password}</h3>
            </div>
          </>
        );
      })}
    </div>
  );
};

export default Variables;
