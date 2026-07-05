"use client";

import PageLayout from "@/components/PageLayout";
import PersonnelSection from "@/components/PersonnelSection";

export default function StaffPage() {
  return (
    <PageLayout>
      <div className="pt-8">
        <PersonnelSection />
      </div>
    </PageLayout>
  );
}
