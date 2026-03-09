import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Mooloolaba() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "mooloolaba")!} />
  );
}
