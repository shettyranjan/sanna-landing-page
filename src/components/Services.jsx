// CardSlider.jsx
import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Card from 'react-bootstrap/Card';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'swiper/css';
import 'swiper/css/navigation';

// Inline styles for dark/light mode and animations
const cardSliderStyles = `
  .card-slider-container {
    width: 100%;
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 1rem;
  }
  .card-slider-container .swiper-slide {
    display: flex;
    justify-content: center;
    align-items: stretch;
    height: auto;
    padding: 12px 0;
  }
  .card-slider-container .card {
    width: 100%;
    max-width: 280px;
    height: 100%;
    display: flex;
    flex-direction: column;
    border: none;
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275), 
                box-shadow 0.35s ease, 
                background-color 0.3s ease;
  }

  /* Light mode */
  @media (prefers-color-scheme: light) {
    .card-slider-container .card {
      background-color: #ffffff;
      color: #212529;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
    }
    .card-slider-container .card:hover {
      transform: translateY(-6px);
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
    }
    .card-slider-container .swiper-button-prev,
    .card-slider-container .swiper-button-next {
      color: #495057;
      background-color: rgba(255, 255, 255, 0.85);
      border: 1px solid rgba(0, 0, 0, 0.08);
    }
  }

  /* Dark mode */
  @media (prefers-color-scheme: dark) {
    .card-slider-container .card {
      background-color: #1e1e2d;
      color: #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    }
    .card-slider-container .card:hover {
      transform: translateY(-6px);
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    }
    .card-slider-container .card-title { color: #f8f9fa; }
    .card-slider-container .card-text { color: #adb5bd; }
    .card-slider-container .swiper-button-prev,
    .card-slider-container .swiper-button-next {
      color: #e9ecef;
      background-color: rgba(30, 30, 46, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.1);
    }
  }

  .card-slider-container .card-title {
    font-weight: 600;
    margin-bottom: 0.75rem;
  }
  .card-slider-container .card-text {
    flex-grow: 1;
    line-height: 1.5;
  }

  /* Navigation buttons */
  .card-slider-container .swiper-button-prev,
  .card-slider-container .swiper-button-next {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin-top: -20px;
    top: 50%;
    transition: all 0.3s ease;
    backdrop-filter: blur(4px);
  }
  .card-slider-container .swiper-button-prev:hover,
  .card-slider-container .swiper-button-next:hover {
    transform: scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  }

  /* Hide arrows on mobile */
  @media (max-width: 767.98px) {
    .card-slider-container .swiper-button-prev,
    .card-slider-container .swiper-button-next {
      display: none !important;
    }
  }
`;

// Inject styles once
const styleId = 'card-slider-styles';
if (!document.getElementById(styleId)) {
  const style = document.createElement('style');
  style.id = styleId;
  style.textContent = cardSliderStyles;
  document.head.appendChild(style);
}

const cards = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  title: `Card ${i + 1}`,
  text: 'Some quick example text to build on the card title and showcase responsive design with Swiper.',
}));

export default function CardSlider() {
  return (
    <div className="card-slider-container py-4">
      <Swiper
        modules={[Navigation]}
        spaceBetween={24}
        slidesPerView={1}
        navigation
        breakpoints={{
          768: { slidesPerView: 2, spaceBetween: 20 },
          992: { slidesPerView: 3, spaceBetween: 24 },
          1200: { slidesPerView: 5, spaceBetween: 24 },
        }}
        loop={false}
        grabCursor={true}
      >
        {cards.map((card) => (
          <SwiperSlide key={card.id}>
            <Card className="h-100">
              <Card.Body className="d-flex flex-column">
                <Card.Title>{card.title}</Card.Title>
                <Card.Text className="flex-grow-1">{card.text}</Card.Text>
              </Card.Body>
            </Card>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
