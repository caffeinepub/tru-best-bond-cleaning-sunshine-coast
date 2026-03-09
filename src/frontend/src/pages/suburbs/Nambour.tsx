import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Nambour() {
  return <SuburbPage suburb={suburbsData.find((s) => s.slug === "nambour")!} />;
}
