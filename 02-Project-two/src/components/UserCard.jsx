import React from 'react'
import biswa from '../assets/biswa-port.jpeg'
import "./UserCard.css"

function UserCard() {
  return (

    <div className='user-container'>
        <p id='user-name'>Biswajit Rout</p>
        <img id='user-img' src={biswa} alt='biswa'></img>
        <p id='user-dedc'>Learning React Js from Babber</p>
    </div>
  )
}

export default UserCard