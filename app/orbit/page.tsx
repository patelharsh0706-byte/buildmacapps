import type { Metadata } from "next";
import { AppPage } from "@/components/AppPage";
import { OrbitCompare } from "@/components/OrbitCompare";
import { OrbitInstall } from "@/components/OrbitInstall";
import { getApp } from "@/lib/apps";

const app = getApp("orbit");

export const metadata: Metadata = { title: `${app.name}: ${app.kind.toLowerCase()} for Mac`, description: app.blurb };

export default function Page() {
  return <AppPage app={app} install={<OrbitInstall />} compare={<OrbitCompare />} />;
}
