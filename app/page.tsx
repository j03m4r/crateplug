import Image from "next/image";
import Section from "./components/Section";
import GithubRelease from "./components/GithubRelease";

export default function Home() {
  return (
    <div className="flex flex-col gap-y-20">
      <Section title="About Crateplug" color_id={1} id="about">
        <div className="w-full h-full flex flex-col justify-center items-center gap-y-4">
          <p className="w-full text-xl">→ Welcome to Crateplug, the easiest, simplest way to generate and download mp3 files from Youtube videos and playlists. Built for producers who'd rather be making music than fighting with YouTube converters. Grab a single track or an entire playlist, and Crateplug handles the rest — fast downloads, smart resume, and zero ads getting in your way.</p>
          <Image src="/images/crateplug.png" alt="Crateplug Logo" width={600} height={40} className="my-8" />
        </div>
      </Section>
      <Section title="Releases" color_id={2} id="releases">
        <GithubRelease />
      </Section>
      <Section title="Contact us" color_id={3} id="contact">
        <div className="w-full h-full flex flex-col justify-start items-start gap-y-4">
          <p className="text-xl">Have questions or feedback? Join our <a href="https://discord.gg/xFTNW4gW" className="text-blue-line hover:text-orange-line">Discord!</a></p>
        </div>
      </Section>
      <div className="w-full h-102 relative overflow-hidden">
        <Image src="/images/record_v3.png" className="animate-spin absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[180px]" alt="Crateplug Logo" width={800} height={40} />
      </div>
    </div>
  );
}
