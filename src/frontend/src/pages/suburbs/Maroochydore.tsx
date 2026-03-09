import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Maroochydore() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "maroochydore")!} />
  );
}
