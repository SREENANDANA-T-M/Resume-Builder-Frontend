import commonAPI from "./commonAPI"
import { serverURL } from "./serverURL"

// add resume-post-stepper form
export const addResumeAPI = async (reqBody) => {
    return await commonAPI("POST", `${serverURL}/all-resumes`, reqBody)
}
// get a particular resume data
export const getAResumeAPI = async (id) => {
    return await commonAPI("GET", `${serverURL}/all-resumes/${id}`) //path parameter
}
export const updateResumeAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${serverURL}/all-resumes/${id}`, reqBody)
}
export const getAllResumesAPI = async () => {
    return await commonAPI("GET", `${serverURL}/all-resumes`)
}
export const deleteResumeAPI=async(id)=>{
    return await commonAPI("DELETE",`${serverURL}/all-resumes/${id}`)
}