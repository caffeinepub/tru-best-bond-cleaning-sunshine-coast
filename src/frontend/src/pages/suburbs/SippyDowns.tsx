import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function SippyDowns() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "sippy-downs")!} />
  );
}
