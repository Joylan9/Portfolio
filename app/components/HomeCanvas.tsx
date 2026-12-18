'use client';

import CanvasLoader from "./common/CanvasLoader";
import ScrollWrapper from "./common/ScrollWrapper";
import Experience from "./experience";
import Footer from "./footer";
import Hero from "./hero";
import Story from "./story";

const HomeCanvas = () => {
  return (
    <CanvasLoader>
      <ScrollWrapper>
        <Hero/>
        <Story/>
        <Experience/>
        <Footer/>
      </ScrollWrapper>
    </CanvasLoader>
  );
};
export default HomeCanvas;
