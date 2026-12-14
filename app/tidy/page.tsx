import type { Metadata } from "next";
import { AppPage } from "@/components/AppPage";
import { TidyDemo } from "@/components/TidyDemo";
import { getApp } from "@/lib/apps";

const app = getApp("tidy");

export const metadata: Metadata = { title: `${app.name}: ${app.kind.toLowerCase()} for Mac`, description: app.blurb };

export default function Page() {
  return <AppPage app={app} demo={<TidyDemo />} />;
}
