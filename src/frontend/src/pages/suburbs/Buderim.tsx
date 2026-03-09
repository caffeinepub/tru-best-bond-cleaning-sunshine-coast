import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Buderim() {
  return <SuburbPage suburb={suburbsData.find((s) => s.slug === "buderim")!} />;
}
