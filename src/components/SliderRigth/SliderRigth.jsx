import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import styles from "./SliderRigth.module.css";

import OpenAI from "../../assets/OpenAI.png";
import Bling from "../../assets/bling.png";
import DevNetwork from "../../assets/DevNetwork.png";
import Olist from "../../assets/logo_olist.png";

function SliderRigth() {
  const logos = [
    OpenAI,
    Bling,
    DevNetwork,
    Olist,
    OpenAI,
    Bling,
    DevNetwork,
    Olist,
    OpenAI,
    Bling,
    DevNetwork,
    Olist,
  ];

  return (
    <section id="parceiros" className="container my-5">
      <h1
        style={{
          color: "#133d55",
          fontSize: "2.5rem",
          fontWeight: "700",
          marginBottom: "1rem",
          textAlign: "center",
        }}
      >
        Alguns de nossos parceiros:
      </h1>

      <br />
      <br />

      {/* <h2
        style={{
          color: "#133d55",
          fontSize: "1.1rem",
          fontWeight: "400",
          marginBottom: "3rem",
          maxWidth: "700px",
          marginInline: "auto",
          lineHeight: "1.6",
        }}
      >
        Utilizamos as linguagens de programação mais avançadas para transformar
        suas ideias em sistemas de sucesso!
      </h2> */}

      <Swiper
        modules={[Autoplay]}
        loop={true}
        speed={5000}
        autoplay={{
          delay: 1,
          disableOnInteraction: false,
        }}
        slidesPerView={5}
        spaceBetween={40}
        allowTouchMove={false}
        className={styles.techSwiper}
      >
        {logos.map((logo, index) => (
          <SwiperSlide key={index} className={styles.slide}>
            <img src={logo} alt="logo" />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}

export default SliderRigth;
