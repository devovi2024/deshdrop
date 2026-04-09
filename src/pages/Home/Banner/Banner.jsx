import React from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

import bannerImage1 from "../../../assets/images/banner1.png";
import bannerImage2 from "../../../assets/images/banner2.png";
import bannerImage3 from "../../../assets/images/banner3.png";

const banners = [
  {
    image: bannerImage1,

  },
  {
    image: bannerImage2,

  },
  {
    image: bannerImage3,

  },
];

const Banner = () => {
  return (
    <div className="relative w-full ">
      <Carousel
        autoPlay
        infiniteLoop
        showArrows={false}
        showThumbs={false}
        showStatus={false}
        interval={5000}
      >
        {banners.map((banner, index) => (
          <div key={index} className=" w-full h-full">
            <img
              src={banner.image}
              alt={`Banner ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default Banner;