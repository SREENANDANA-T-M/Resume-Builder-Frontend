import React from 'react'
import { IoDocumentTextSharp } from "react-icons/io5";
import { FaFileDownload } from "react-icons/fa";
import { Link } from 'react-router-dom';


function ResumeGenerator() {
  return (
    <>
      <div className="container mt-5"></div>
      <h1 className='text-center'>Create a job-winning Resume in minutes</h1>
      <div className="row mt-5">
        <div className="col-1"></div>
        <div className="col-4">
          <div className='shadow rounded p-5 text-center'>
            <IoDocumentTextSharp className='fs-1 mb-2 text-primary' />
            <h4>  Add your information</h4>
            <p>  Add pre-written examples to each section</p>
            <h4>  Step-1</h4>
          </div>
        </div>

        <div className="col-2"></div>
        <div className="col-4">
          <div className='shadow rounded p-5 text-center'>
            <FaFileDownload className='fs-1 mb-2 text-primary' />
            <h4>  Download your Resume</h4>
            <p>  Downlad and start applying</p>
            <h4>  Step-2</h4>
          </div>
        </div>
        <div className="col-1"></div>
      </div>
      <div className='text-center mt-5'>
        <Link to={"/form"} ><button className='btn btn-success'>Let's Start</button></Link>
      </div>
    </>
  )
}

export default ResumeGenerator