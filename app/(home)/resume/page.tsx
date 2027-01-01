import { Resume, resumeMetadata } from "./Resume";

export const metadata = resumeMetadata("en");

export default function ResumePage() {
  return <Resume lang="en" />;
}
