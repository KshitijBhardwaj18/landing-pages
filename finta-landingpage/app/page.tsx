import Container from "@/components/container";
import {Navbar} from "@/components/navbar";
import Hero from "@/components/hero";

export default function Home() {
  return (
    <div className="layout">
       <Container>
        <div className="left-line"></div>
        <div className="right-line"></div>
         <Navbar /> 
         <Hero/>  
        
       </Container>

       <div className="hero-image-container">
        <div className="horizontal-line"/>
        <img alt="hero-image" src="/hero.webp" className="hero-image"/>
       </div>
    </div>
  );
}
