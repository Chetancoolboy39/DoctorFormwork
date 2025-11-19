import "../App.css";

const Footer = () => {
  return (
    <>
      <footer className="main-footer">
        <div className="footer-content">
          <span className="footer-center">
            © {new Date().getFullYear()} Doctor Formworks. All rights reserved.
          </span>
          <div className="footer-social">
            {/* Example social icons, replace # with your links */}
            <a href="#" aria-label="Facebook">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="#" aria-label="Twitter">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="#" aria-label="LinkedIn">
              <i className="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
