import { useState } from 'react';

const BookShelf = () => {

    const [books, setBooks] = useState([]);
    const [newBook, setNewBook] = useState({
        title :'',
        author:'',
    });

    const handleInputChange = (event) => {
        setNewBook({ ...newBook, [event.target.name]: event.target.value });
        };
    
        const handleSubmit = (event) => {
            event.preventDefault();
            setBooks([...books, newBook]);
            setNewBook({
                title :'',
                 author:'',
            });
        };


    return (
        <>
        
        <div className="bookshelfDiv">
            <form onSubmit={handleSubmit}>
            <div className="formDiv">
            <h3>Add a Book</h3>
            <label htmlFor="title">Book Title: </label>
          <input
            id="title"
            name="title"
            value={newBook.title}
            onChange={handleInputChange}
            />
            <label htmlFor="author">Author: </label>
          <input
            id="author"
            name="author"
            value={newBook.author}
            onChange={handleInputChange}
          />
            </div>
            <button type="submit">Add Book</button>
            </form>
            </div>


        <div className="bookCardsDiv">
                {books.map((book, index) => (
                    <div className="bookCard" key={index}>
                        <h4>{book.title}</h4>
                        <p>{book.author}</p>
                    </div>
                ))};
        </div>
        </>
    );
};

export default BookShelf;