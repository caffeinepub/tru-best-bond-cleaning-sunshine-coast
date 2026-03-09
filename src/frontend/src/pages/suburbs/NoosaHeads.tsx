import { SuburbPage } from "./SuburbPage";
import { suburbsData } from "./suburbsData";
export default function NoosaHeads() {
  return (
    <SuburbPage suburb={suburbsData.find((s) => s.slug === "noosa-heads")!} />
  );
}
