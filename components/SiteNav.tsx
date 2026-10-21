import Navbar from "@/components/Navbar";
import { dict } from "@/content/en";

export default function SiteNav() {
  return <Navbar nav={dict.nav} email={dict.site.email} />;
}
