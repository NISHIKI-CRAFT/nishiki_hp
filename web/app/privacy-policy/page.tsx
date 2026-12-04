import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How NISHIKI LIST handles the information you create and store in the app.",
};

export default function PrivacyPolicy() {
  redirect("/apps/list/privacy-policy");
}
