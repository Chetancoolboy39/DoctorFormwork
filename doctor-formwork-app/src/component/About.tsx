import aboutImage from "../assets/about-us.png";

function About() {
  return (
    <div
      className="container-fluid py-5"
      style={{ width: "100%", height: "74vh", overflow: "hidden" }}
    >
      <div className="row d-flex align-items-center">
        {/* Left Content Section */}
        <div className="col-lg-6 col-md-6 col-12">
          <div className="about-content px-1">
            <h4>ABOUT US</h4>
            <p>
              Doctor Formwork Consulting Engineers are a ‘one-stop consultancy’,
              established in 2011 to accommodate all structural design for
              Enabling works requirements. Whether you’re a large-scale
              contractor or a small organization, we are highly motivated,
              responsive, and driven for finding the right solutions to all our
              customers.
            </p>
            <p>
              Our vast experience in the construction industry enables us to
              provide a commercially beneficial solution for all your value
              engineering needs. Our knowledge of construction engineering and
              how sites and subcontractors work “in the real world” is
              important. You will find us as a positive presence with our
              relentless dedication in finding the right solution for all
              applications.
            </p>
            <p>
              Regular feedback from our extensive client base proves that
              contractors appreciate specialist knowledge.
            </p>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="col-lg-6 col-md-6 col-12 text-center">
          <h4 className="mb-3">OUR SPECIALITY</h4>
          <img
            src={aboutImage}
            alt="About Us"
            className="img-fluid w-75 rounded"
          />
        </div>
      </div>
    </div>
  );
}

export default About;
