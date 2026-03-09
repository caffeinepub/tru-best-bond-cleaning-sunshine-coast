import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function KawanaWaters() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "kawana-waters")!} />
  );
}
