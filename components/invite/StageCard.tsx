import Image from "next/image";
import { HERO_IMAGE, ORGANIZATION } from "@/lib/site";
import Lights from "./Lights";

/** The card face that sits under the gold foil: topbar, lights and the neon hero. */
export default function StageCard() {
  return (
    <div className="bg-card-stage relative">
      <header className="bg-topbar relative flex items-center justify-between gap-4 px-6 py-4">
        <b className="font-display text-[18px] leading-none font-normal tracking-[.06em] text-ink">
          {ORGANIZATION.toUpperCase()}
        </b>
        <span className="text-[11px] leading-none font-extrabold tracking-[.2em] text-ink">
          YOU&apos;RE INVITED
        </span>
      </header>

      <Lights />

      <div className="relative px-6 pt-12 pb-14 text-center">
        <div className="logo relative inline-block w-[184px] max-w-[52%] animate-float">
          <Image
            src={HERO_IMAGE}
            width={460}
            height={388}
            alt="Cocoma butterfly wearing a Santa hat"
            sizes="184px"
            preload
            className="block aspect-[460/388] h-auto w-full"
          />
        </div>

        <p className="kicker mt-8 text-[clamp(10px,2.9vw,12px)] leading-none font-extrabold tracking-[clamp(.18em,.9vw,.32em)] whitespace-nowrap text-red">
          THE COCOMA CHRISTMAS PARTY
        </p>

        <h1 className="neon relative mt-6 font-display text-[clamp(76px,25vw,132px)] leading-[.9] font-normal tracking-[-.005em] uppercase">
          <span className="neon-y">SANTA&apos;S</span>
          <span className="neon-w">AFTER</span>
          <span className="neon-y">
            HOU<span className="neon-flick">R</span>S
          </span>
        </h1>

        <p className="pill-red mt-8 inline-flex min-h-12 items-center rounded-full px-6 py-2 text-[15px] leading-[1.3] font-bold text-white">
          Santa&apos;s Off Duty. The Party&apos;s On.
        </p>
      </div>
    </div>
  );
}
