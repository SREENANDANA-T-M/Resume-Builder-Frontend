import React, { useEffect, useState } from 'react'
import { deleteResumeAPI, getAllResumesAPI } from '../services/allApi'
import { MdDelete } from "react-icons/md";



function History() {
  const [allResumes, setAllResumes] = useState()

  const getAllResumes = async () => {
    try {
      const result = await getAllResumesAPI()
      console.log(result);
      if (result.status == 200) {
        setAllResumes(result.data)
      }
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    getAllResumes()
  }, [])

  const deleteAResumes=async(id)=>{
    try {
      const result = await deleteResumeAPI(id)
      console.log(result);
       getAllResumes()
      }
      catch (error) {
      console.log(error);
    }
    
  }
  return (
    <>
      <div className='container'>
        <div className="row mt-5">
          {
            allResumes?.length > 0 ?
              allResumes?.map((resume, index) => (
                <div key={index} className="col-4">
                  <div className="card mb-3" style={{ width: "100%" }}>
                    <div className="card-header d-flex justify-content-between">
                      <h4>{resume.professionalData.name}</h4>
                      <span onClick={()=>deleteAResumes(resume?.id)} className='fs-5 text-white btn btn-danger d-flex justify-content-center align-items-center'><MdDelete /></span>
                    </div>
                    <div className="card-body">
                      <h5 className='card-title'>{resume.professionalData.jobTitle} </h5>
                      <p>{resume.summary}</p>
                    </div>
                  </div>
                </div>

              ))

              :
              <p>No Resumes Added</p>
          }

        </div>
      </div>
    </>
  )
}

export default History