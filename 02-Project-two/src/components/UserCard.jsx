import React from 'react'
import biswa from '../assets/biswa-port.jpeg'
import "./UserCard.css"

const UserCard = (props) => {
  return (

    <div className='user-container' style={props.style}>
        <p id='user-name'>{props.name}</p>
        <img id='user-img' src={props.image} alt={props.name}></img>
        <p id='user-dedc'>{props.desc}</p>
    </div>
  )
}

export default UserCard





