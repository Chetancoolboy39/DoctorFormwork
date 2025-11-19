import img1 from "../assets/slider/ss-1.jpg";
import img2 from "../assets/slider/ss-2.png";
import img3 from "../assets/slider/ss-3.jpg";
import img4 from "../assets/slider/ss-4.jpg";
import { Carousel } from "react-bootstrap";
import "./Home.css"; // Add this line to import custom styles

const images = [img1, img2, img3, img4];

const Home = () => {
  return (
    <>
      <div className="carousel-container">
        <Carousel controls={false} indicators={false} fade interval={2000}>
          {images.map((src, index) => (
            <Carousel.Item key={index}>
              <img
                className="d-block w-100 slider-image"
                src={src}
                alt={`Slide ${index + 1}`}
              />
            </Carousel.Item>
          ))}
        </Carousel>
        <div className="content-overlay">
          <h1>Welcome to Doctor Formworks</h1>
          <p>Experience the best services with us.</p>
        </div>
      </div>
    </>
  );
};

export default Home;
