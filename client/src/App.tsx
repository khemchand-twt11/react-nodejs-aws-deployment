import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Books from "./pages/Books";
import AddBook from "./pages/AddBook";
import UpdateBook from "./pages/UpdateBook"

export default function App() {
  return (
    <BrowserRouter>
      <div style={{display:"flex", gap:"10px"}}>
      <Link to="/register">Register</Link>
      <br />
      <Link to="/books">Go to Books</Link>
      <br/>
      <Link to="/books/add">Add Book</Link>
      </div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/books" element={<Books />} />
        <Route path="/books/add" element={<AddBook />} />
        <Route path="/books/update" element={<UpdateBook />} />
      </Routes>
    </BrowserRouter>
  );
}
