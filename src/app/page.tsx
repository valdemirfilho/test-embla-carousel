import Image from "next/image";

import "@/components/css/embla.css";

import EmblaCarousel from "@/components/EmblaCarousel";
import { EmblaOptionsType } from "embla-carousel";

import { SLIDES_DATA } from "./data";

const OPTIONS: EmblaOptionsType = { loop: true };

export default function Home() {
  return (
    <>
      <EmblaCarousel slides={SLIDES_DATA} options={OPTIONS} />
    </>
  );
}
