"use client";

import PageLayout from "@/components/PageLayout";
import DepartmentsSection from "@/components/DepartmentsSection";

export default function DepartmentsPage() {
  return (
    <PageLayout>
      <div className="pt-8">
        <DepartmentsSection />
      </div>
    </PageLayout>
  );
}
