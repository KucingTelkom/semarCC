import Nav from "./components/Nav";
import HeroSlider from "./components/HeroSlider";
import Marquee from "./components/Marquee";
import StudioStatement from "./components/StudioStatement";
import Programs from "./components/Concerts";
import Musicians from "./components/Musicians";
import Manifesto from "./components/Manifesto";
import Timeline from "./components/Timeline";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import CollaborationBanner from "./components/CollaborationBanner";
import Footer from "./components/Footer";

const TWEAKS = {
  heroIntensity: 1.0,
  heroDensity: 24,
  showMarquee: true,
};

export default function Home() {
  return (
    <>
      <Nav />
      <HeroSlider tweaks={TWEAKS} />
      {TWEAKS.showMarquee && <Marquee />}
      <StudioStatement />
      <Programs />
      <Musicians />
      <Manifesto />
      <Timeline />
      <Gallery />
      <Testimonials />
      <CollaborationBanner />
      <Footer />
    </>
  );
}
