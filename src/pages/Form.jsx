import React, { useState } from 'react'
import StepperForm from "../components/StepperForm"
import Preview from "../components/Preview"


function Form() {
  const [resumeData, setResumeData] = useState({
    professionalData: {
      name: "",
      jobTitle: "",
      location: "",
      email: "",
      phone: "",
      github: "",
      linkedin: "",
      portfolio: ""
    },
    educationData: {
      course: "",
      college: "",
      university: "",
      year: ""
    },
    experience: {
      jobRole: "",
      company: "",
      jobLocation: "",
      duration: ""
    },
    skills: [],
    summary: ""
  })
  const [isResumeAdded, setIsResumeAdded] = useState(false)
  const [resumeId, setResumeId] = useState("")
  console.log(isResumeAdded)
  return (
    <>
      {isResumeAdded ?
        <div className="conatainer-fluid">
          <div className="row">
            <div className="col-2">
            </div>
            <div className="col-8">
              <Preview resumeId={resumeId} resumeData={resumeData} isResumeAdded={isResumeAdded} setResumeData={setResumeData} />
            </div>
            <div className="col-2">
            </div>
          </div>
        </div>
        :
        <div className="conatainer-fluid">
          <div className="row">
            <div className="col-6">
              <StepperForm setResumeData={setResumeData} resumeData={resumeData} setIsResumeAdded={setIsResumeAdded} setResumeId={setResumeId} />
            </div>
            <div className="col-6">
              <Preview resumeData={resumeData} setResumeData={setResumeData} />
            </div>
          </div>
        </div>
      }
    </>
  )
}

export default Form