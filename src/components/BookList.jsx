import React from 'react'
import { MyTable } from './MyTable'

export const BookList = ({books,setbooks }) => {

  const cols = Object.keys(books.length > 0 && books[0])

  const deleteHandler = (r) => {
    //alert("delete handler called.." + r?.id);
    setbooks(books.filter((b)=>b.id!=r.id))
  };

  return (
    <div style={{textAlign:'center'}}>
        <h3>Book List</h3>

        <MyTable class="table table-dark"
            cols={cols}
            data={books}
            actions = {[
              {
                  lable: "Delete",
                  class: "btn btn-danger",
                  funName: deleteHandler,
              },
            ]}
        />
    </div>
  )
}
