"use client";

import PageLayout from "@/components/PageLayout";
import AboutSection from "@/components/AboutSection";

export default function AboutPage() {
  return (
    <PageLayout>
      <div className="pt-8">
        <AboutSection />
      </div>
    </PageLayout>
  );
}
