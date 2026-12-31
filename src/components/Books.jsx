import React, { useState } from 'react'
import { BookList } from './BookList';
import { CreateBook } from './CreateBook';

export const Books = () => {

    const [books, setbooks] = useState([
        {
            id: 1,
            name: "Java Programming",
            price: 450,
            author: "James Gosling"
        },
        {
            id: 2,
            name: "Python Programming",
            price: 550,
            author: "Guido van Rossum"
        },
        {
            id: 3,
            name: "React JS",
            price: 600,
            author: "Jordan Walke"
        },
        {
            id: 4,
            name: "C Programming",
            price: 350,
            author: "Dennis Ritchie"
        },
        {
            id: 5,
            name: "Data Structures",
            price: 500,
            author: "Mark Allen Weiss"
        }
    ])

  return (
    <div>
       
        <h1>BOOKS COMPONENT</h1>
         <CreateBook books={books} setbooks={setbooks}></CreateBook>
        <BookList books={books} setbooks={setbooks}></BookList>
        </div>
  )
}
