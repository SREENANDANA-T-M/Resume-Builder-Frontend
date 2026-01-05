import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../services/allApi';
import Swal from 'sweetalert2'


const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review &Submit'];

function StepperForm({ resumeData, setResumeData, setIsResumeAdded, setResumeId }) {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
  const [inputSkill, setInputSkill] = useState("")
  const suggestions = ["HTML", "JAVA", "PYTHON", "JAVASCRIPT", "C", "C++"]


  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };
  // add skill
  const addSkill = (inputSkill) => {
    console.log(inputSkill)
    if (!inputSkill) {
      alert("please add a skill")
    } else {
      if (resumeData.skills.includes(inputSkill)) {
        alert(`${inputSkill} already added`)
      }
      else {
        setResumeData({ ...resumeData, skills: [...resumeData.skills, inputSkill] })
      }
    }
  }
  const handleDeleteSkill = (delSkill) => {
    setResumeData({ ...resumeData, skills: [...resumeData.skills.filter(item => item != delSkill)] })
  }

  const handleSubmit = async () => {
    const { name, jobTitle, location, email, phone, github, linkedin, portfolio } = resumeData.professionalData
    const { course, college, university, year } = resumeData.educationData
    const { jobRole, company, jobLocation, duration } = resumeData.experience
    const { skills, summary } = resumeData
    if (!name || !jobTitle || !location || !email || !phone || !github || !linkedin || !portfolio || !course || !college || !university || !year || !jobRole || !company || !jobLocation || !duration || !summary || !skills.length) {
      alert(`Fill the data completely`)
    } else {
      try {
        const result = await addResumeAPI(resumeData)
        console.log("api result", result)
        if (result.status == 201) {
          setResumeId(result.data.id)
          // alert("Resume Added Succecsfully")
          Swal.fire({
            title: "Resume Added Successfully",
            icon: "success",
          });
          setIsResumeAdded(true)
        } else {
          alert("Error In Adding Resume")
          // Swal.fire({
          //   icon: "error",
          //   title: "Oops...",
          //   text: "Error In Adding Resume!",
          // });
        }
      } catch (error) {
        console.log(error);
      }
    }
  }

  const renderSteppArrayContent = (stepCount) => {
    switch (stepCount) {
      case 0: return (
        <div>
          <h1>Personal Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField value={resumeData.professionalData.name} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, name: e.target.value } })} label="Full Name" variant="outlined" />
            <TextField value={resumeData.professionalData.jobTitle} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, jobTitle: e.target.value } })} label="Job Title" variant="outlined" />
            <TextField value={resumeData.professionalData.location} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, location: e.target.value } })} label="Location" variant="outlined" />
          </div>
        </div>
      )
      case 1: return (
        <div>
          <h1>Contact Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField value={resumeData.professionalData.email} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, email: e.target.value } })} label="Email" variant="outlined" />
            <TextField value={resumeData.professionalData.phone} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, phone: e.target.value } })} label="Phone Number" variant="outlined" />
            <TextField value={resumeData.professionalData.github} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, github: e.target.value } })} label="Github Profile Link" variant="outlined" />
            <TextField value={resumeData.professionalData.linkedin} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, linkedin: e.target.value } })} label="LinkedIn Profile Link" variant="outlined" />
            <TextField value={resumeData.professionalData.portfolio} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, professionalData: { ...resumeData.professionalData, portfolio: e.target.value } })} label="Portfolio Profile Link" variant="outlined" />
          </div>
        </div>
      )
      case 2: return (
        <div>
          <h1>Education Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField value={resumeData.educationData.course} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, course: e.target.value } })} label="Course Name" variant="outlined" />
            <TextField value={resumeData.educationData.college} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, college: e.target.value } })} label="College Name" variant="outlined" />
            <TextField value={resumeData.educationData.university} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, university: e.target.value } })} label="University Name" variant="outlined" />
            <TextField value={resumeData.educationData.year} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, educationData: { ...resumeData.educationData, year: e.target.value } })} label="Year of Passout" variant="outlined" />
          </div>
        </div>
      )
      case 3: return (
        <div>
          <h1>Professional Details</h1>
          <div className='d-flex row p-3 gap-2'>
            <TextField value={resumeData.experience.jobRole} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, jobRole: e.target.value } })} label="Job Or Internship" variant="outlined" />
            <TextField value={resumeData.experience.company} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, company: e.target.value } })} label="Company Name" variant="outlined" />
            <TextField value={resumeData.experience.jobLocation} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, jobLocation: e.target.value } })} label="Location" variant="outlined" />
            <TextField value={resumeData.experience.duration} id="outlined-basic" onChange={(e) => setResumeData({ ...resumeData, experience: { ...resumeData.experience, duration: e.target.value } })} label="Duration" variant="outlined" />
          </div>
        </div>
      )
      case 4: return (
        <div>
          <div>
            <h1>Skills</h1>
            <div className='d-flex align-items-center justify-content-between px-3'>
              <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} sx={{ width: "600px" }} id="outlined-basic" label="Enter Skills" variant="outlined" />
              <Button onClick={() => addSkill(inputSkill)} variant="outlined">Add</Button>
            </div>
          </div>
          <h3>Suggestins:</h3>
          <div className='d-flex flex-wrap gap-4 mt-3'>
            {suggestions.map((skill) => (
              <Button onClick={() => addSkill(skill)} variant="outlined">{skill}</Button>
            ))}
          </div>

          <h3>Added Skills</h3>
          <div className='d-flex flex-wrap gap-4 mt-3'>
            {resumeData.skills.map((item) => (
              <span className='btn btn-primary me-3 mb-2'>{item}<button onClick={() => handleDeleteSkill(item)} className='btn text-light'>X</button> </span>
            ))
            }
          </div>
        </div >
      )
      case 5: return (
        <div className='d-flex row p-3'>
          <h1>Professional Summary</h1>
          <TextField value={resumeData.summary} onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })} multiline rows={5} id="outlined-basic" label="Write a Short Summary of Your Self" variant="outlined" />
        </div>
      )
    }

  }

  return (
    <>
      <Box sx={{ width: '100%' }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
              <Button onClick={handleSubmit}>Submit</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
            {renderSteppArrayContent(activeStep)}
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>
    </>
  )
}

export default StepperForm