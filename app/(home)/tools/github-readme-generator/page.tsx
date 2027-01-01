import ToolPage, { toolMetadata } from "../ToolPage";
import Editor from "./Editor";
export const metadata = toolMetadata("github-readme-generator");
export default function Page() {
  return (
    <ToolPage
      slug="github-readme-generator"
      guide={
        <>
          <div>
            <h2>Where do I put my profile README?</h2>
            <p>
              Create a public repository with the same name as your GitHub
              username. Put README.md in its root. Review the rendered file on
              GitHub before sharing your profile.
            </p>
            <a href="https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme">
              GitHub profile README guide ↗
            </a>
          </div>
          <div>
            <h2>What should I feature?</h2>
            <p>
              Pick a project someone can try or inspect. Give it a short
              description that explains who it helps and what you built. Use the
              website field for a portfolio or demo.
            </p>
          </div>
        </>
      }
    >
      <Editor />
    </ToolPage>
  );
}
