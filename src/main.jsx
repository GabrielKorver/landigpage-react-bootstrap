import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Header from "./components/Header/Header";
import PrimaryBps from "./components/PrimaryBps/PrimaryBps";
import Steps from "./components/Steps/Steps";
import TechSlider  from "./components/TechSlider/TechSlider";
import Slider from "./components/Slider/Slider";
import SliderRigth from "./components/SliderRigth/SliderRigth";
import Benefits from "./components/Benefits/Benefits";
import FAQ from "./components/FAQ/FAQ"
import Contacts from "./components/Contacts/Contacts";
import Footer from "./components/Footer/Footer";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <PrimaryBps />
    <Steps />
    <TechSlider />
    <Slider />
    <SliderRigth />
    <Benefits />
    <FAQ />
    <Contacts />
    <Footer />
  </StrictMode>,
);
