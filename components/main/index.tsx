'use client';

import { useState } from "react"
import Preloader from "../general/preloader";
import Navbar from "../general/nav-bar";
import HeroSection from "./hero-section";
import ProgramsSection from "./program-selection";
import TrainersSection from "./trainers-section";
import PricingSection from "./pricing-section";
import ContactSection from "../general/contact-section";
import Footer from "../general/footer";

export default function Index() {
    const [loaded, setLoaded] = useState(false);
    return (
        <>
            {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
                {loaded && (
                    <div className="min-h-screen bg-background">
                        <Navbar />
                        <main className="pt-0 lg:pt-[15vh]">
                            <HeroSection />
                            <ProgramsSection />
                            <TrainersSection />
                            <PricingSection />
                            <ContactSection />
                        </main>
                        <Footer />
                    </div>
                )}
        </>
    )
}