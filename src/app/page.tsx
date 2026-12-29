import { getPublicSiteData } from "@/lib/repository";
import { HomeClientShell } from "@/components/HomeClientShell";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getPublicSiteData();
  return <HomeClientShell data={data} />;
}
