
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Introduction from "@/components/sections/introduction";
import SelectedWork from "@/components/sections/selected-work";
import Interests from "@/components/sections/interests";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Introduction />
        <SelectedWork />
        <Interests />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
