import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { updateBook } from "../api/books.api";
export default function Update() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const location = useLocation()
  const data:any = location.state;
  const navigate = useNavigate()
  async function handleUpdate() {
    try {
       await updateBook(data.id, {
        title,
        author,
      });
      alert("Update successful");
      navigate("/books")
    } catch (err: any) {
      alert(err.message);
    }
  }

  return (
    <div>
      <h2>Update Book</h2>
      <input onChange={e => setTitle(e.target.value)} />
      <input type="text" onChange={e => setAuthor(e.target.value)} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
