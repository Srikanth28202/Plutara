import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Trainer Dashboard",
};

export default function TrainerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <DashboardShell role="trainer">{children}</DashboardShell>;
}

