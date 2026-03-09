import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function PeregianBeach() {
  return (
    <SuburbPage
      suburb={suburbsData.find((s) => s.slug === "peregian-beach")!}
    />
  );
}
