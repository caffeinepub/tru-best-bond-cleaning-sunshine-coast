import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function Palmview() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "palmview")!} />
  );
}
