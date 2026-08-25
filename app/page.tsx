import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroPage from "./components/HeroPage";
import Portfolio from "./components/Portfolio";
import Reviews from "./components/Reviews";

export default function Home() {
  return (
    <div className="font-sans font-medium text-neutral-800 bg-white">
      <Header />
      <HeroPage />
      <Portfolio />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  );
}
