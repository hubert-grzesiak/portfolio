import { Resume, resumeMetadata } from "../Resume";

export const metadata = resumeMetadata("pl");

export default function ResumePage() {
  return <Resume lang="pl" />;
}
