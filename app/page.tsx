import { BookingSection } from "@/components/BookingSection";
import { CallToAction } from "@/components/CallToAction";
import { Explore } from "@/components/Explore";
import { Fleet } from "@/components/Fleet";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ScrollEffects } from "@/components/ScrollEffects";
import { VideoSection } from "@/components/VideoSection";
import { WhyUs } from "@/components/WhyUs";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <BookingSection />
        <Fleet />
        <Explore />
        <VideoSection />
        <WhyUs />
        <CallToAction />
      </main>
      <Footer />
      <ScrollEffects />
    </>
  );
}
