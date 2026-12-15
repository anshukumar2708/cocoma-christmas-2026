import { Fragment } from "react";

const BULBS = 9;

/** Fairy-light strand: yellow bulbs with twinkling red ones in between. */
export default function Lights() {
  return (
    <div
      aria-hidden="true"
      className="lights relative overflow-hidden whitespace-nowrap p-2 text-center text-[14px] leading-none tracking-[9px] text-yellow"
    >
      {/* keep every <i> a direct sibling so :nth-of-type staggers the twinkle */}
      {Array.from({ length: BULBS }, (_, i) => (
        <Fragment key={i}>
          •<i>•</i>
        </Fragment>
      ))}
      •
    </div>
  );
}
