import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function TwinWaters() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "twin-waters")!} />
  );
}
