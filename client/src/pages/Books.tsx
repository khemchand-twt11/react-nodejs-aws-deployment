import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../api/books.api";
import { useNavigate } from 'react-router-dom';

type Book = {
  id: number;
  title: string;
  author: string;
};

export default function Books() {

  const [books, setBooks] = useState<Book[]>([]);
  const navigate = useNavigate();
  async function loadBooks() {
    try {
      const data:any = await getBooks();
      setBooks(data);
    } catch (err: any) {
      alert(err.message);
    }
  }

  function handleUpdate(id:number){
    navigate("/books/update",{ state: { id} })
  }

  async function handleDelete(id: number) {
    try {
      await deleteBook(id);
      loadBooks();
    } catch (err: any) {
      alert(err.message);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  return (
    <div className="middle-container">
    <div>
      <h2 style={{marginBottom:"30px"}}>My Books</h2>

      {books.map((book) => (
        <div style={{marginBottom:"40px"}}>
         <span style={{marginRight:"100px", }} className="text">{book.title}</span>
         <span className="text">{book.author}</span>

        <div key={book.id} style={{marginTop:"10px"}}>
          <button className="button" onClick={() => handleDelete(book.id)}>Delete Book</button>
          <button className="button" onClick={() => handleUpdate(book.id)}>Update Book</button>
        </div>
        </div>
      ))}
      </div>
    </div>
  );
}
