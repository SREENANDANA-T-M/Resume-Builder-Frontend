import React from 'react'
import { Link } from "react-router-dom";


function Pnf() {
  return (
    <>
      <div 
        className="d-flex flex-column justify-content-center align-items-center text-white"
        style={{
          width: "120vw",
          height: "100vh",
          backgroundImage: "url('https://t3.ftcdn.net/jpg/06/07/26/98/360_F_607269834_nYFxArnRcQfBIynd6DIjgBPIKqAKdyKK.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat"
        }}
      >
        <Link to={"/"}  className="btn btn-primary mt-3 " style={{marginLeft:"600px"}}>
          Go Home
        </Link>
      </div>
    </>
  )
}

export default Pnf