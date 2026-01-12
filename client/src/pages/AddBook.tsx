import { useState } from "react";
import { createBook } from "../api/books.api";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const navigate = useNavigate();

  async function handleAdd() {
    try {
      await createBook({
        title,
        author,
      });

      alert("Book added");
      navigate("/books");
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div className="middle-container">
    <div>
      <h2 style={{textAlign:"center", color:"black"}}>Add Book</h2>

      <input
        className="input"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />
       <br/>
       <br/>
      <input
        className="input"
        placeholder="Author"
        onChange={(e) => setAuthor(e.target.value)}
      />
         <br/>
         <br/>
      <button className="button" onClick={handleAdd} style={{marginLeft:"0px"}}>Add</button>
    </div>
    </div>
  );
}
