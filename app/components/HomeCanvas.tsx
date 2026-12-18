'use client';

import CanvasLoader from "./common/CanvasLoader";
import ScrollWrapper from "./common/ScrollWrapper";
import Experience from "./experience";
import Footer from "./footer";
import Hero from "./hero";
import HireScroll from "./hire/HireScroll";
import Story from "./story";

const HomeCanvas = () => {
  return (
    <CanvasLoader>
      <ScrollWrapper>
        <Hero/>
        <Story/>
        <Experience/>
        <Footer/>
        <HireScroll/>
      </ScrollWrapper>
    </CanvasLoader>
  );
};
export default HomeCanvas;
