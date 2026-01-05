import React from 'react'
import { Link } from 'react-router-dom';

function LandingPage() {
  return (
    <>
      <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://media.clipchamp.com/word/4000/co1sTND6kmA43OYKFppf1')", backgroundSize: "cover", backgroundAttachment: "fixed" }}>
        <div className='row mt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 shadow border py-5 rounded my-5 text-center bg-white'>
            <h4>Designed to get hired</h4>
            <p>Your skills, your story, your next job-all in one</p>
            <Link to={"/resume"}><button className='btn btn-primary'>Make your Resume</button></Link>
          </div>
          <div className='col-12 col-md-4'></div>

        </div>
      </section>
      <section className='p-5' >
        <h1 className='text-center'>Tools</h1>
        <div className="row align-items-center">
          <div className="col-md-6">
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards </p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters </p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings </p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in organized manner </p>
          </div>
          <div className="col-md-6">
            <img src="https://images.resumgo.com/2021/03/ARMANI-Elegant-Resume-Template-Plain-White-Background.png" alt="" className='w-50 ms-5' />
          </div>
        </div>

      </section>
      <section style={{ width: "100%", overflow: "hidden", height: "450px", backgroundImage: "url('https://png.pngtree.com/thumb_back/fh260/background/20230613/pngtree-resume-and-resume-template-on-a-blue-table-image_2974658.jpg')", backgroundSize: "cover", backgroundAttachment: "fixed" }}></section>
      <section>
        <div className="row">
          <div className="col-6">
            <h1 className='text-center text-dark mt-5'>Testimony</h1>
            <p className='text-center text-dark mt-5'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam saepe tenetur sequi velit nemo minima dolorem reprehenderit. Animi repudiandae nulla, cumque iure officia omnis saepe quae, maiores sunt impedit suscipit! Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit neque at laboriosam tenetur harum? Alias quos sed commodi, tenetur, nobis cupiditate placeat facere vero eligendi ullam esse quod, error optio!
            Aspernatur obcaecati iure odio quos eius veniam minus eaque alias voluptates porro quidem, autem quibusdam natus tempora id ullam laborum sed. Corporis delectus quasi recusandae, id quas sit accusamus autem.
            Eius error deleniti soluta iste ea aperiam minima dolorum. Reprehenderit magni dolor delectus, ad, fuga blanditiis fugit est fugiat maxime, earum laudantium tempore? Excepturi distinctio officia ab, dolorum non maiores. </p>
          </div>
          <div className="col-6">
            <div className="row mt-5">
              <div className="col-4">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIV99IJOGUBMQBy9kccOQsAyq36yzt0BRYUw&s" className="img-fluid rounded" alt="" style={{width:"150px"}} />
              </div>
              <div className="col-4">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhA_VuqI8DqCHBMlOg_Y6KMjEuJsX_prJX9g&s" className="img-fluid rounded" alt="" style={{width:"150px"}} />
              </div>
              <div className="col-4">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQF-ZJ29KhQGjA9vh0R3yG7Rf1G_eIifvdOsjlTrn0Tg&s" className="img-fluid rounded" alt=""style={{width:"150px"}}  />
              </div>
            </div>
            <div className="row mt-5 mb-5">
              <div className="col-4">
                <img src="https://img.freepik.com/free-photo/confident-cheerful-young-businesswoman_1262-20881.jpg?semt=ais_hybrid&w=740&q=80" className="img-fluid rounded" alt="" style={{width:"150px", height:"160px"}} />
              </div>
              <div className="col-4">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkXXNPp_JsRDRq63cnhNNDahprJgG1cNQegQ&s" className="img-fluid rounded" alt="" style={{width:"150px",height:"160px"}} />
              </div>
              <div className="col-4">
                <img src="https://img.freepik.com/premium-photo/profile-picture-happy-young-caucasian-male-employee-worker-look-camera_704049-344.jpg" className="img-fluid rounded" alt=""style={{width:"150px",height:"160px"}}  />
              </div>
            </div>


          </div>
        </div>
      </section>

    </>
  )
}

export default LandingPage