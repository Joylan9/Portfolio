import HomeCanvas from "./components/HomeCanvas";
import SeoContent from "./components/seo/SeoContent";
import SiteNav from "./components/seo/SiteNav";
import JsonLd, { personNode, profilePageNode, websiteNode } from "./components/seo/JsonLd";

const Home = () => {
  return (
    <>
      <JsonLd graph={[websiteNode, personNode, profilePageNode('/')]} />
      <SiteNav />
      <HomeCanvas />
      <SeoContent />
    </>
  );
};
export default Home;
