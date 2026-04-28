import PlaceholderPage from "../components/PlaceholderPage";

export const metadata = { title: "Press & Recognition — Semar Chamber & Choir" };

export default function PressPage() {
  return (
    <PlaceholderPage
      eyebrow="§ Press"
      title="What the room"
      italic="remembers."
      description="A curated collection of press reviews, patron endorsements, and critical notices from every major Semar production. For high-resolution press assets, media credentials, and interview requests, access the Press & Media track in the Collaboration Portal."
      cta={{ href: "/login?redirect=/collaborate", label: "Access Press Kit" }}
    />
  );
}
