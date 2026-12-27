import Link from "next/link";
import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="footer wrap">
      <p>
        {profile.name}, {profile.location}
      </p>
      <Link href="/contact">Contact me</Link>
    </footer>
  );
}
