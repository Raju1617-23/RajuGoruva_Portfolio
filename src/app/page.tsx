import { existsSync } from "fs";
import path from "path";
import Portfolio from "@/components/Portfolio";

export default function Page() {
  // Add public/profile.jpg and rebuild to show the photograph.
  return <Portfolio hasPhoto={existsSync(path.join(process.cwd(), "public", "profile.jpg"))} />;
}
