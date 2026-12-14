import type { Metadata } from "next";
import { PrivacyPage } from "@/components/app-page";
import { appIconUrl } from "@/lib/github";
import { unspent } from "@/lib/apps";

// The policy text is PRIVACY.md in github.com/nisabmohd/unspent, rebuilt at most once an hour.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Unspent privacy policy",
  description: "How Unspent: Expense Tracker, by mid apps, handles your data: it never sends it anywhere.",
  icons: { icon: appIconUrl(unspent.repo) },
  openGraph: { title: "Unspent privacy policy", url: "/unspent/privacy", type: "article" },
};

export default function UnspentPrivacy() {
  return <PrivacyPage app={unspent} name="Unspent" />;
}
