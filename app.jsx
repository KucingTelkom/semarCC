// App — composes the orchestra website with default values inlined.
const TWEAKS = {
  heroIntensity: 1.0,
  heroDensity: 24,
  showMarquee: true,
};

function App() {
  return (
    <>
      <Nav />
      <Hero tweaks={TWEAKS} />
      {TWEAKS.showMarquee && <Marquee />}
      <Programs />
      <Musicians />
      <Manifesto />
      <Timeline />
      <Gallery />
      <Testimonials />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("app")).render(<App />);
