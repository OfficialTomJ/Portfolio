import LinksLayout from './LinksLayout';
import Image from "next/image";
import Link from "next/link";
import ProfilePic from "../../../public/profile.jpg";
import LinkBox from '@/Components/LinkBox';

export default function Links() {
  
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12">
      <div className="max-w-lg">
        <div className="container max-w-2xl flex flex-col items-center">
          <Image
            src={ProfilePic}
            className="w-28 pb-4 items-center rounded-full"
            alt="ProfilePic"
          />
          <p>
            Hey there, I&apos;m Tom!{" "}
            <span className="inline-block animate-wave">👋</span>
          </p>
          <p className="font-display font-semibold text-center">@officialtomj</p>
          <p className="text-center text-body pb-12 pt-4">
            🇦🇺 25 | Sydney Australia <br></br>
            💰 Crypto since 2015
          </p>
        </div>
        <LinkBox
          title="THE BLUEPRINT, FREE CRYPTO TRADING COURSE 🎓"
          href="https://mentor.thomas-johnston.com/"
        />
        <div className="bg-line h-px w-full mb-4 mt-2"></div>
        <LinkBox
          title="SUBSCRIBE TO THE CRYPTO CHRONICLES NEWSLETTER 📬"
          href="https://crypto-chronicles.beehiiv.com/"
        />
        <LinkBox
          title="Join the Trading Discord! 📈"
          href="https://discord.gg/8tK967YJ6y"
        />
        <LinkBox
          title="Follow me on Instagram! 📸"
          href="https://www.instagram.com/officialtomj"
        />
        <LinkBox
          title="Follow me on TikTok! 🤳"
          href="https://www.tiktok.com/@officialtomj"
        />

        <LinkBox
          title="Subscribe to me on YouTube! 🎥"
          href="https://www.youtube.com/@OfficialTomJ"
        />
        <div className="bg-line h-px w-full mb-4 mt-2"></div>
        <LinkBox
          title="Personal Portfolio 👔"
          href="https://www.thomas-johnston.com/portfolio"
        />
      </div>
    </main>
  );
}
