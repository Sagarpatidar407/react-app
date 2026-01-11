
import { useState } from "react"

function App() {

  const [formData, setFormData] = useState({
    name: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };


  return (
    <>
    <form onSubmit={handleSubmit}>
      Name: <input name="name" onChange={handleChange} /><br /><br />
      Password: <input name="password" type="password" onChange={handleChange} />
      <button>Submit</button>
    </form>
    <p>Name: {formData.name}</p>
    </>
  );
};



export default App
