import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { classNames } from "../util/lang"

const GitHubRepoLink: QuartzComponent = ({ displayClass }: QuartzComponentProps) => {
  return (
    <div class={classNames(displayClass, "github-repo-link")}> 
      <a
        href="https://github.com/cghayden/security-plus-study"
        target="_blank"
        rel="noopener noreferrer"
      >
        View on GitHub
      </a>
    </div>
  )
}

GitHubRepoLink.css = `
.github-repo-link {
  margin-top: 0.75rem;
}

.github-repo-link > a {
  color: var(--secondary);
  font-family: var(--headerFont);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
}

.github-repo-link > a:hover {
  color: var(--tertiary);
}
`

export default (() => GitHubRepoLink) satisfies QuartzComponentConstructor