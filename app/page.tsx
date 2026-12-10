import React from "react";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import IntroSection from "@/components/IntroSection";
import VenueFeatures from "@/components/VenueFeatures";
import EventTypes from "@/components/EventTypes";
import PullQuote from "@/components/PullQuote";
import WeddingSites from "@/components/WeddingSites";
import Amenities from "@/components/Amenities";
import Testimonials from "@/components/Testimonials";
import VideoPopup from "@/components/VideoPopup";
import PackageTeaser from "@/components/PackageTeaser";

export default function Home() {
  return (
    <>
      <VideoPopup />
      <Hero />
      <StatsBar />
      <IntroSection />
      <WeddingSites />
      <EventTypes />
      <PackageTeaser />
      <PullQuote />
      <VenueFeatures />
      <Amenities />
      <Testimonials />
    </>
  );
}
