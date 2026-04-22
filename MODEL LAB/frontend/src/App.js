import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [form, setForm] = useState({
    title: "",
    author: "",
    price: ""
  });
  const [oldTitle, setOldTitle] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [books, setBooks] = useState([]);
  const [deleteId, setDeleteId] = useState("");
  const updateBook = async () => {
  await axios.put("http://localhost:5000/update", {
    oldTitle,
    newTitle
  });

  setOldTitle("");
  setNewTitle("");
  loadBooks();
};
  const loadBooks = async () => {
    const res = await axios.get("http://localhost:5000/books");
    setBooks(res.data);
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const addBook = async () => {
    await axios.post("http://localhost:5000/add", form);
    setForm({ title: "", author: "", price: "" });
    loadBooks();
  };

  const deleteBook = async () => {
    await axios.delete("http://localhost:5000/delete/" + deleteId);
    setDeleteId("");
    loadBooks();
  };

  return (
    <div style={{ textAlign: "center", fontFamily: "Arial" }}>

      <h2>BOOKS HOLDER</h2>
      <h3>Add Book</h3>
      <div style={{
      
        padding: "20px",
        width: "300px",
        margin: "auto",
        borderRadius: "10px"
      }}>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e)=>setForm({...form, title: e.target.value})}
          style={{ margin: "5px", padding: "8px", width: "90%" }}
        />

        <input
          placeholder="Author"
          value={form.author}
          onChange={(e)=>setForm({...form, author: e.target.value})}
          style={{ margin: "5px", padding: "8px", width: "90%" }}
        />

        <input
          placeholder="Price"
          value={form.price}
          onChange={(e)=>setForm({...form, price: e.target.value})}
          style={{ margin: "5px", padding: "8px", width: "90%" }}
        />

        <button
          onClick={addBook}
          style={{
            marginTop: "10px",
            padding: "8px 15px",
            
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Add Book
        </button>

      </div>
      <h3>Delete Book</h3>
      <br />
      <div>
        <input
          placeholder="Enter ID to delete"
          value={deleteId}
          onChange={(e)=>setDeleteId(e.target.value)}
          style={{ padding: "8px", width: "250px" }}
        />

        <button
          onClick={deleteBook}
          style={{
            marginLeft: "10px",
            padding: "8px 15px",
          
            color: "white",
            border: "none",
            borderRadius: "5px"
          }}
        >
          Delete
        </button>
      </div>

      <div style={{ marginTop: "20px" }}>
  <h3>Update Book</h3>

  <input
    placeholder="Old Title"
    value={oldTitle}
    onChange={(e)=>setOldTitle(e.target.value)}
    style={{ padding: "8px", margin: "5px" }}
  />

  <input
    placeholder="New Title"
    value={newTitle}
    onChange={(e)=>setNewTitle(e.target.value)}
    style={{ padding: "8px", margin: "5px" }}
  />

  <button
    onClick={updateBook}
    style={{
      padding: "8px 15px",
      color: "white",
      border: "none",
      borderRadius: "5px"
    }}
  >
    Update
  </button>
</div>
      <h3>Books List</h3>

{books.map((b) => (
  <p key={b._id}>
    {b._id} | {b.title} | {b.author} | ₹{b.price}
  </p>
))}
    </div>
  );
}
export default App;