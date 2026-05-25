import { useState } from "react";

export const Exam = () => {
  const [book, setBook] = useState({
    title: "",
    publication: "",
    price: "",
    isbn: "",
  });

  const [id, setId] = useState("");
  const [message, setMessage] = useState("");

  const fetchbyid = async () => {
    fetch(`http://localhost:3000/book/${id}`)
      .then((response) => {
        if (response.ok) {
          return response.json();
        } else {
          throw new Error("Book not found");
        }
      })
      .then((data) => {
        setBook(data);
        setMessage("");
        console.log(data);
      })
      .catch((error) => {
        console.log("Error -> " + error);
        setMessage("BOOK NOT FOUND");
      });
  };

  return (
    <div className="mx-auto">
      <h1>PRN :: 260243020104</h1>
      <h2>Name :: Vaibhav Ramesh Kurhewar</h2>

      <h1>Book Fetch</h1>

      <label>ID : </label>
      <input
        type="text"
        value={id}
        onChange={(e) => setId(e.target.value)}
        onBlur={fetchbyid}
      />

      <br />
      <br />

      <span>{message}</span>

      <br />
      <br />

      <label>Title : </label>

      <input className="" type="text" value={book.title} />

      <br />
      <br />

      <label>Publication : </label>

      <input type="text" value={book.publication}  />

      <br />
      <br />

      <label>Price : </label>

      <input type="text" value={book.price}  />

      <br />
      <br />

      <label>ISBN : </label>

      <input type="text" value={book.isbn} className="mx-auto"/>
    </div>
  );
};