import Button from "./Props/Button";
import Input from "./Props/Input";

function Home(params) {
  const Add = () => {
    alert("Add button Clicked");
  };
  const update = () => {};
  return (
    <div>
      <h1>Homepage</h1>
      <Button onClick={Add} text="Add" /> <br />
      <input className={"input"} placeholder={"Username"} onChange={update} />
    </div>
  );
}

export default Home;
