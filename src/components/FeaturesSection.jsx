import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaStar, FaRocket, FaShieldAlt } from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    { icon: <FaStar size={40} color="orange" />, title: "Premium Quality" },
    { icon: <FaRocket size={40} color="orange" />, title: "Fast Performance" },
    {
      icon: <FaShieldAlt size={40} color="orange" />,
      title: "Secure & Reliable",
    },
  ];

  return (
    <section
      style={{
        backgroundColor: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 0",
      }}
    >
      <Container>
        <Row className="justify-content-center">
          {features.map((feature, index) => (
            <Col
              key={index}
              xs={12}  // full width on mobile
              sm={6}   // 2 per row on small tablets
              md={4}   // 3 per row on desktop
              className="d-flex justify-content-center mb-4"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  borderRadius: "12px",
                  padding: "20px 30px",
                  gap: "15px",
                  minWidth: "250px",
                  maxWidth: "300px",
                }}
              >
                {feature.icon}
                <h5 style={{ margin: 0, fontWeight: 600 }}>{feature.title}</h5>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default FeaturesSection;