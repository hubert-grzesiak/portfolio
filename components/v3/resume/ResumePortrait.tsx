import ProfileCard from "@components/reactbits/ProfileCard";

import { PORTRAIT_SRC } from "@lib/portrait";

// Foil mask: a lattice of small four-point sparkles, so the holo reads as stamped foil
// instead of a colour cast over the whole (opaque) photo.
const FOIL_PATTERN = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><defs><pattern id='s' width='10' height='10' patternUnits='userSpaceOnUse'><path d='M2.5 -1Q2.5 2.5 6 2.5Q2.5 2.5 2.5 6Q2.5 2.5 -1 2.5Q2.5 2.5 2.5 -1Z M7.5 6Q7.5 7.5 9 7.5Q7.5 7.5 7.5 9Q7.5 7.5 6 7.5Q7.5 7.5 7.5 6Z'/></pattern></defs><rect width='200' height='200' fill='url(#s)'/></svg>",
)}`;

// Decorative: the h1 right below names him. No device-orientation tilt (no permission prompt).
// Reduced motion: the card skips its intro and tilt, and ignores the pointer, so it stays static.
const ResumePortrait = () => (
  <ProfileCard
    avatarUrl={PORTRAIT_SRC}
    iconUrl={FOIL_PATTERN}
    name=""
    title=""
    showUserInfo={false}
    intro={false}
    radius={14}
    holo={0.6}
    glare={0.45}
    tiltStrength={10}
    className="motion-reduce:pointer-events-none lg:w-[220px] [&_img]:object-[50%_25%]"
  />
);

export default ResumePortrait;
