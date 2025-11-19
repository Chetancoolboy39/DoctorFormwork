import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const EngineeredServices: React.FC = () => {
  return (
    <Container className="my-5">
      <Row>
        <Col md={12}>
          <h2 className="text-left mb-4">Engineered Services Offered</h2>
          <p>
            At Doctor Formwork Consulting Engineers, we are dedicated to
            providing a comprehensive suite of specialized Construction
            Engineering services. Our aim is to enhance our reputation for
            expertise while meeting all of our clients' needs. We focus on
            delivering top-tier engineering, design, and technical support for
            enabling works across a variety of structures.
          </p>
          <p>
            We pride ourselves on offering a range of engineered services for
            the construction industry, including but not limited to:
          </p>

          <div
            style={{
              maxHeight: "500px", // You can adjust the height as needed
              overflowY: "auto",
              paddingRight: "15px", // Adds space for the scrollbar if needed
              border: "1px solid #ccc", // Optional border for the scrollable area
              marginTop: "20px",
              padding: "10px",
            }}
            className="bg-light shadow-sm rounded"
          >
            <h5>Analysis and Design of:</h5>
            <ul>
              <li>
                Enabling Structures: Essential supports for various projects.
              </li>
              <li>
                Formwork Systems: Design of temporary molds to shape concrete.
              </li>
              <li>
                Falsework or Scaffolding: Temporary structures that support
                formwork or other components during construction.
              </li>
              <li>
                Shoring Works: Temporary support systems for unstable soil or
                structures.
              </li>
              <li>
                Floating Caissons and Barges: Specialized platforms for
                underwater construction projects.
              </li>
              <li>
                Temporary Service Bridges: Custom-designed bridges for temporary
                usage during construction.
              </li>
            </ul>

            <h5 className="mt-4">Additional Services:</h5>
            <ul>
              <li>
                Construction Methods & Planning: Expertise in developing the
                most efficient and safe construction methods for complex
                projects.
              </li>
              <li>
                Technical and Commercial Evaluation of Bought-Out Systems:
                Bridge Deck Erection Systems such as Overhead and Underslung
                Launching Gantries, Segment Lifters, Form Travellers, Precast
                Segment Molds, Gantry Cranes, etc.
              </li>
              <li>
                System Formworks: In-depth analysis and assessment of purchased
                system formworks for quality and suitability.
              </li>
              <li>
                Precast Construction Yard Planning, Design, and Mobilization
                Support: Full support for precast construction, from initial
                design to mobilization of materials.
              </li>
              <li>
                Temporary Works Coordination: Coordination and management of all
                temporary works necessary for the smooth execution of
                construction projects.
              </li>
              <li>
                Technical Support for Tender Stage Construction Planning:
                Detailed support during the tender stage, including construction
                planning and enabling material take-off for accurate cost
                estimation.
              </li>
            </ul>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default EngineeredServices;
