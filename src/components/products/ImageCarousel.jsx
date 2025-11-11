import React, { useState } from "react";
import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

const ImageCarousel = ({ imgs }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [sliderRef, instanceRef] = useKeenSlider({
    initial: 0,
    slideChanged(slider) {
      setCurrentSlide(slider.track.details.rel);
    },
    created() {
      setLoaded(true);
    },
    loop: true,
  });
  return (
    <div className="bg-white w-full h-[80%] sm:h-[83%] lg:h-[82%]">
      <div className="navigation-wrapper w-full h-full relative">
        <div ref={sliderRef} className="keen-slider h-full">
          {imgs.map((img, index) => (
            <img
              key={index}
              src={img}
              alt=""
              className="w-full h-full object-cover keen-slider__slide"
            />
          ))}
        </div>
        {loaded && instanceRef.current && (
          <>
            <Arrow
              left
              onClick={(e) =>
                e.stopPropagation() || instanceRef.current?.prev()
              }
              disabled={currentSlide === 0}
            />

            <Arrow
              onClick={(e) =>
                e.stopPropagation() || instanceRef.current?.next()
              }
              disabled={
                currentSlide ===
                instanceRef.current.track.details.slides.length - 1
              }
            />
          </>
        )}
        {loaded && instanceRef.current && (
          <div
            className="dots absolute bottom-4 left-1/2 transform -translate-x-1/2 
                flex space-x-2 z-10"
          >
            {[
              ...Array(instanceRef.current.track.details.slides.length).keys(),
            ].map((idx) => {
              return (
                <button
                  key={idx}
                  onClick={() => {
                    instanceRef.current?.moveToIdx(idx);
                  }}
                  className={`dot w-3 h-3 rounded-full border border-white ${currentSlide === idx ? " bg-white scale-110" : "bg-gray-400/70"} transition-all duration-300`}
                ></button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

function Arrow(props) {
  const disabled = props.disabled ? " arrow--disabled" : "";
  return (
    <svg
      onClick={props.onClick}
      className={`arrow w-10 h-10 absolute top-[50%] ${
        props.left ? "arrow--left left-1" : "arrow--right right-1"
      } ${disabled} hover:cursor-pointer hover:scale-120 transition-all duration-300 ease-in-out`}
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      {props.left && (
        <path d="M16.67 0l2.83 2.829-9.339 9.175 9.339 9.167-2.83 2.829-12.17-11.996z" />
      )}
      {!props.left && (
        <path d="M5 3l3.057-3 11.943 12-11.943 12-3.057-3 9-9z" />
      )}
    </svg>
  );
}

export default ImageCarousel;
