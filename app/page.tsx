import Invite from "@/components/invite/Invite";
import RestCard from "@/components/invite/RestCard";
import StageCard from "@/components/invite/StageCard";
import { FIT_SCRIPT } from "@/lib/fit";
import {
  CALENDAR_URL,
  EVENT_END,
  EVENT_START,
  HERO_IMAGE,
  ORGANIZATION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Event",
      "@id": `${SITE_URL}/#event`,
      name: `${SITE_NAME} — The Cocoma Christmas Party`,
      description: SITE_DESCRIPTION,
      startDate: EVENT_START,
      endDate: EVENT_END,
      eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      image: [`${SITE_URL}/opengraph-image.png`, `${SITE_URL}${HERO_IMAGE}`],
      url: SITE_URL,
      location: {
        "@type": "Place",
        name: ORGANIZATION,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Andheri West, Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
      },
      organizer: { "@id": `${SITE_URL}/#org` },
      isAccessibleForFree: true,
      potentialAction: { "@type": "ScheduleAction", target: CALENDAR_URL },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#org`,
      name: ORGANIZATION,
      logo: `${SITE_URL}${HERO_IMAGE}`,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      about: { "@id": `${SITE_URL}/#event` },
      publisher: { "@id": `${SITE_URL}/#org` },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Invite stage={<StageCard />} rest={<RestCard />} />
      {/* sizes the unscratched card to the screen before first paint (no jump, no scroll) */}
      <script dangerouslySetInnerHTML={{ __html: FIT_SCRIPT }} />
    </>
  );
}
