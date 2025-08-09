"use client";

import React, { useState, useEffect, useCallback } from "react";
import { EmblaOptionsType } from "embla-carousel";
import useEmblaCarousel from "embla-carousel-react";

type SlideDataType = {
  companyTitle: string;
  companySubtitle: string;
  solution: string;
};

type PropType = {
  slides: SlideDataType[];
  options?: EmblaOptionsType;
};

const EmblaCarousel: React.FC<PropType> = (props) => {
  const { slides, options } = props;
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel(options);
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    // containScroll: 'keepSnaps',
    dragFree: false,
    loop: true,
  });

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
    },
    [emblaMainApi, emblaThumbsApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    onSelect();

    emblaMainApi.on("select", onSelect).on("reInit", onSelect);
    emblaThumbsApi.on("select", () => {
      emblaMainApi.scrollTo(emblaThumbsApi.selectedScrollSnap());
    });
  }, [emblaMainApi, emblaThumbsApi, onSelect]);

  return (
    <div className="embla">
      <div className="embla-thumbs">
        <div className="embla-thumbs__viewport" ref={emblaThumbsRef}>
          <div className="embla-thumbs__container">
            {slides.map((slide, index) => (
              <Thumb
                key={index}
                onClick={() => onThumbClick(index)}
                selected={index === selectedIndex}
                index={index}
                slide={slide}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="embla__viewport" ref={emblaMainRef}>
        <div className="embla__container">
          {slides.map((slide, index) => (
            <div className="embla__slide" key={index}>
              <div className="embla__slide__container">
                <div>
                  <h4>{slide.companySubtitle}</h4>
                  <br />
                  <p>{slide.solution}</p>
                  <br />
                  <p>see more</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

type ThumbPropType = {
  selected: boolean;
  index: number;
  onClick: () => void;
  slide: SlideDataType;
};

const Thumb: React.FC<ThumbPropType> = (props) => {
  const { selected, index, onClick, slide } = props;

  return (
    <div
      className={"embla-thumbs__slide".concat(
        selected ? " embla-thumbs__slide--selected" : ""
      )}
    >
      <button
        onClick={onClick}
        type="button"
        className="embla-thumbs__slide__container"
      >
        {/* <img src={slide.companyLogo} alt={`Logo da ${slide.companyLogo}`} /> */}
        <div>{slide.companyTitle}</div>
      </button>
    </div>
  );
};

export default EmblaCarousel;
