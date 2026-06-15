// import React from 'react'
import { RiBookmarkLine } from 'react-icons/ri'

const Cards = (props) => {
  return (
    <>
      <div id="main">
        <div id="top">
          <img src={props.logo}  />
          <div>
            <button>Save <RiBookmarkLine size={15}/> </button>
          </div>
        </div>
        <div id="center">
          <h4>{props.name} <span>{props.datePosted}</span></h4>
          <h3> {props.role} </h3>
          <div className="tag">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        <div id="bottom">
          <div id="cash">
            <h3>${props.pay}/hr</h3>
            <p>{props.location}</p>
          </div>
          <div id="apply">
            <button>Apply Now</button>
          </div>
        </div>
      </div>
    </>
  )
}
export default Cards