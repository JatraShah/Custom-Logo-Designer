import { contactMapData } from '../../data/contactData';

export default function ContactMap() {
  return (
    <section
      aria-label={contactMapData.regionLabel}
      className="w-full overflow-hidden bg-brand-surface"
    >
      <iframe
        src={contactMapData.embedUrl}
        title={contactMapData.title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-[260px] w-full border-0 md:h-[clamp(290px,22vw,420px)]"
      />
    </section>
  );
}
