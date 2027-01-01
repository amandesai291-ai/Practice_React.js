import React from 'react'

export const MyCard = ({children}) => {
  return (
    <div style={{alignItems:'center'}}>

        <div style={{
        margin:0,
        padding:0,
        height:"auto",
        width:"auto",
        color:"White",
        backgroundColor:"Black",
        border:"1px solid black"}} className='card'>
        {children}
        </div>
    </div>
  )
}
