import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function CoolumBeach() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "coolum-beach")!} />
  );
}
