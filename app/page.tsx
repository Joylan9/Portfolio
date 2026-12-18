import HomeCanvas from "./components/HomeCanvas";
import HireSection from "./components/hire/HireSection";
import SeoContent from "./components/seo/SeoContent";
import JsonLd, { personNode, profilePageNode, websiteNode } from "./components/seo/JsonLd";

const Home = () => {
  return (
    <>
      <JsonLd graph={[websiteNode, personNode, profilePageNode('/')]} />
      <HomeCanvas />
      {/* After the 3D scroll ends, the page itself scrolls on into the form. */}
      <section id="hire" aria-label="Hire Joylan"
        className="bg-[#0a0a0a] py-24 text-white select-text md:py-32 [&_*]:select-text">
        <HireSection idPrefix="home-hire" />
        <p className="mx-auto mt-16 w-full max-w-6xl px-6 text-[13px] text-white/45 md:px-12">
          Story footage from <a href="https://www.pexels.com" target="_blank" rel="noopener" className="underline underline-offset-2">Pexels</a>.
        </p>
      </section>
      <SeoContent />
    </>
  );
};
export default Home;
