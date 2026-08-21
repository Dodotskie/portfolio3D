import { Link } from "react-router";
import { FaFacebook, FaFacebookMessenger } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import heroImage from "@/assets/my-photo.jfif";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="mx-auto grid min-h-[690px] max-w-[1080px] grid-cols-2 items-center gap-16 px-7 py-20 max-[700px]:grid-cols-1 max-[700px]:gap-8 max-[700px]:px-5" aria-labelledby="hero-title">
      <div>
        <p className="text-5xl font-bold leading-none text-[#111a3a] max-[700px]:text-4xl">Hi,</p>
        <h1 className="my-4 max-w-[620px] text-[clamp(2.8rem,5vw,4.6rem)] font-bold leading-[1.08] tracking-[-.04em] max-[700px]:text-[clamp(2.4rem,11vw,3.5rem)]" id="hero-title">I'm <span className="text-[#426bdb]">Joseph Lester Laguitao</span><br /> a third year BSIT Student.</h1>
        <div className="mt-[34px] flex items-center gap-7">
            <Link to="/contact">
              <Button>Contact Me</Button>
            </Link>
        </div>
        <div className="mt-20 flex items-center gap-8 text-2xl text-[#111a3a]">
          <a className="transition hover:text-[#426bdb]" href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Open Facebook"><FaFacebook /></a>
          <a className="transition hover:text-[#426bdb]" href="https://m.me/lesterlaguitao123" target="_blank" rel="noreferrer" aria-label="Open Messenger"><FaFacebookMessenger /></a>
          <a className="transition hover:text-[#426bdb]" href="https://mail.google.com/mail/u/0/#inbox" aria-label="Send an email with Gmail"><SiGmail /></a>
        </div>
      </div>
      <div className="relative grid min-h-[470px] place-items-center max-[700px]:min-h-[360px]">
        <div className="relative z-[2] aspect-[.82] w-[min(330px,75%)] overflow-hidden rounded-[12%] max-[700px]:w-[250px]">
            <img
              className="h-full w-full object-cover saturate-[.8]"
              src={heroImage}
              alt="Joseph Lester Laguitao"
            />
        </div>
      </div>
    </section>
  );
}
