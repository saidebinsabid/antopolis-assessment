import React from "react";
import Hero from "../Components/Hero";
import { useOutletContext } from "react-router";
import FoodSection from "../Components/FoodSection";
import TeamMemberSection from "../Components/TeamMemberSection";
import PartnerCarousel from "../Components/PartnerCarousel";

const Home = () => {
  const { setBgClass, bgClass } = useOutletContext();
  return (
    <div>
      <section className={`transition-all duration-500 ${bgClass}`}>
        <Hero setBgClass={setBgClass} />
      </section>
      <FoodSection></FoodSection>
      <TeamMemberSection></TeamMemberSection>
      <PartnerCarousel></PartnerCarousel>
    </div>
  );
};

export default Home;
