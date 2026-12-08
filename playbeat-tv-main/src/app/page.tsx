import type { Metadata } from "next";
import { AppShell } from "@/components/stream/app-shell";
import { homeData, shellStats } from "@/lib/shell-data";
import { vodHomeRails } from "@/lib/vod-catalog";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/stream/json-ld";

export const metadata: Metadata = pageMetadata({
  title: "Playbeat Live — Watch Free Live TV Channels, Movies & Web Series",
  description:
    "Stream free live TV channels worldwide plus thousands of movies, web series and dramas on Playbeat Live. News, sports, cinema — free in your browser.",
  path: "https://playbeat.live/",
});

export const revalidate = 300;

export default async function Home() {
  const vod = await vodHomeRails();
  return (
    <>
      <JsonLd data={webPageJsonLd({
        path: "https://playbeat.live/",
        name: "Playbeat Live — Watch Free Live TV Channels, Movies & Web Series",
        description:
          "Stream free live TV channels worldwide plus thousands of movies, web series and dramas on Playbeat Live.",
      })} />
      <AppShell view="home" vod={vod} {...homeData()} {...shellStats()} />
    </>
  );
}
