import React, { useRef } from "react";
import { Carousel, Container, Row, Col, Button } from "react-bootstrap";
import { FaChevronCircleRight, FaChevronCircleLeft } from "react-icons/fa";

const SliderSection = () => {
  const carouselRef = useRef(null);

  const slides = [
    {
      title: "Fast & Reliable",
      description:
        "Experience seamless performance with our cutting-edge technology and optimized delivery systems.",
      img: "/images/slide1.png",
    },
    {
      title: "Secure Platform",
      description:
        "We prioritize your data privacy and ensure enterprise-grade protection for all your transactions.",
      img: "/images/slide2.png",
    },
    {
      title: "Innovative Solutions",
      description:
        "Stay ahead of the competition with intelligent tools built for modern businesses.",
      img: "/images/slide3.png",
    },
  ];

  return (
    <section
      style={{
        backgroundColor: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        padding: "60px 0",
      }}
    >
      <Container>
        <Row className="align-items-center justify-content-center position-relative">
          {/* Left Arrow */}
          <Col
            xs="auto"
            className="d-flex justify-content-center align-items-center"
            style={{ zIndex: 10 }}
          >
            <Button
              onClick={() => carouselRef.current.prev()}
              style={{
                backgroundColor: "transparent",
                border: "none",
              }}
            >
              <FaChevronCircleLeft color="orange" size={30} />
            </Button>
          </Col>

          {/* Carousel */}
          <Col xs={12} md={10}>
            <Carousel
              ref={carouselRef}
              controls={false}
              indicators={false}
              interval={4000}
              fade
            >
              {slides.map((slide, index) => (
                <Carousel.Item key={index}>
                  <Row className="align-items-center">
                    {/* Left Content */}
                    <Col
                      xs={12}
                      md={6}
                      className="p-4 d-flex flex-column justify-content-center"
                    >
                      <h2 style={{ color: "orange", fontWeight: 700 }}>
                        {slide.title}
                      </h2>
                      <p
                        style={{
                          color: "#ccc",
                          marginTop: "10px",
                          lineHeight: 1.6,
                        }}
                      >
                        {slide.description}
                      </p>
                    </Col>

                    {/* Right Image */}
                    <Col
                      xs={12}
                      md={6}
                      className="p-4 d-flex justify-content-center"
                    >
                      <img
                        src={slide.img}
                        alt={slide.title}
                        style={{
                          maxWidth: "100%",
                          height: "auto",
                          borderRadius: "12px",
                        }}
                      />
                    </Col>
                  </Row>
                </Carousel.Item>
              ))}
            </Carousel>
          </Col>

          {/* Right Arrow */}
          <Col
            xs="auto"
            className="d-flex justify-content-center align-items-center"
            style={{ zIndex: 10 }}
          >
            <Button
              onClick={() => carouselRef.current.next()}
              style={{
                backgroundColor: "transparent",
                border: "none",
              }}
            >
              <FaChevronCircleRight color="orange" size={30} />
            </Button>
</Col>
        </Row>
      </Container>
    </section>
  );
};

export default SliderSection;