"use client";

import { useState } from "react";
import AboutSection from "@/components/AboutSection";
import AppointmentModal from "@/components/AppointmentModal";
import EmergencyFooter from "@/components/EmergencyFooter";
import FacilitiesSection from "@/components/FacilitiesSection";
import HeroSection from "@/components/HeroSection";
import ProfileSection from "@/components/ProfileSection";
import ServicesSection from "@/components/ServicesSection";
import SiteHeader from "@/components/SiteHeader";
import TestimonialsSection from "@/components/TestimonialsSection";
import VideosSection from "@/components/VideosSection";
import type { ServiceName } from "@/data/hospitalData";

export default function HospitalWebsite() {
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServiceName | "All">("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [bookingService, setBookingService] = useState<ServiceName | undefined>();

  function openAppointment(service?: ServiceName) {
    setBookingService(service);
    setAppointmentOpen(true);
  }

  function searchServices(query: string, service: ServiceName | "All") {
    setSearchTerm(query);
    setActiveService(service);
  }

  function filterServices(service: ServiceName | "All") {
    setSearchTerm("");
    setActiveService(service);
  }

  return (
    <>
      <SiteHeader onBook={() => openAppointment()} />
      <main>
        <HeroSection onBook={() => openAppointment()} onSearch={searchServices} />
        <ServicesSection
          searchTerm={searchTerm}
          activeService={activeService}
          onFilter={filterServices}
          onBook={openAppointment}
        />
        <ProfileSection />
        <AboutSection />
        <FacilitiesSection />
        <TestimonialsSection />
        <VideosSection />
      </main>
      <EmergencyFooter />
      <AppointmentModal
        open={appointmentOpen}
        initialService={bookingService}
        onClose={() => setAppointmentOpen(false)}
      />
    </>
  );
}
