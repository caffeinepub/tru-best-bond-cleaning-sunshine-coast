import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Caloundra() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "caloundra")!} />
  );
}
