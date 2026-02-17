"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { testimonialsData } from "@/data/data";
import { motion } from "framer-motion";
import { fadeUp, slideRight, zoomIn } from "@/animations";
import "swiper/css";
import "swiper/css/navigation";



const Testimonials = () => {
  const swiperRef = useRef<any>(null);

  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <div className="bg-primary py-15 md:py-24 px-5 md:px-0">
      <div className="md:mx-auto md:w-[85%] max-w-7xl overflow-hidden">
        {/*============== Header ==============*/}
        <div className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-4 md:items-center mb-12">
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            variants={slideRight}
            className="text-3xl md:text-4xl text-center md:text-start lg:text-[47px] font-inter font-medium text-white leading-tight tracking-tight"
          >
            What client say
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            variants={fadeUp}
            className="hidden md:flex justify-end gap-4"
          >
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              disabled={isBeginning}
              className={`w-11 h-11 flex items-center justify-center rounded-full border-2 border-white text-white transition-all
                ${isBeginning ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10 cursor-pointer"}
              `}
              aria-label="Previous slide"
            >
              <FiArrowLeft size={24} />
            </button>

            <button
              onClick={() => swiperRef.current?.slideNext()}
              disabled={isEnd}
              className={`w-11 h-11 flex items-center justify-center rounded-full border-2 border-white text-white transition-all
                ${isEnd ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10 cursor-pointer"}
              `}
              aria-label="Next slide"
            >
              <FiArrowRight size={24} />
            </button>
          </motion.div>
        </div>

        {/*============== Slider ==============*/}
        <Swiper
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            1024: {
              slidesPerView: 2,
            },
          }}
          className="testimonial-swiper h-full"
        >
          {testimonialsData.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="h-full! xl:h-auto! 2xl:h-full!">
              <div className="h-full">
                <div className="bg-grey-2 py-8 px-4 md:px-8 md:py-10 rounded-[30px] min-h-75 h-full flex flex-col md:flex-row gap-8 items-center xl:gap-4">
                  {/*============= Image =============*/}
                  <div className="w-40 shrink-0 h-full group">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="object-cover w-full rounded-3xl group-hover:scale-95 transition-transform duration-500"
                    />
                  </div>

                  {/*============= Content =============*/}
                  <div className="flex flex-col justify-between h-full">
                    <p className="text-dark-blue1 text-base sm:text-lg font-inter font-medium leading-relaxed mb-8">
                      "{testimonial.content}"
                    </p>

                    <div>
                      <h4 className="text-dark-blue1 text-sm md:text-base font-medium font-inter">
                        {testimonial.name}
                      </h4>
                      <p className="text-grey-1 text-xs md:text-sm font-normal font-inter leading-relaxed">
                        {testimonial.role}, {testimonial.location}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/*============ MOBILE BUTTONS ============*/}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2 }}
          variants={zoomIn}
          className="flex mt-4 md:hidden justify-center items-center gap-4"
        >
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
            className={`w-11 h-11 flex items-center justify-center rounded-full border-2 border-white text-white transition-all
              ${isBeginning ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10 cursor-pointer"}
            `}
            aria-label="mobile Previous slide"
          >
            <FiArrowLeft size={24} />
          </button>

          <button
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
            className={`w-11 h-11 flex items-center justify-center rounded-full border-2 border-white text-white transition-all
              ${isEnd ? "opacity-40 cursor-not-allowed" : "hover:bg-white/10 cursor-pointer"}
            `}
            aria-label="mobile Next slide"
          >
            <FiArrowRight size={24} />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Testimonials;