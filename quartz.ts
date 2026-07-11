import GitHubRepoLink from "./quartz/components/GitHubRepoLink"
import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"

const config = await loadQuartzConfig()
export default config

const baseLayout = await loadQuartzLayout()

export const layout = {
	...baseLayout,
	defaults: {
		...baseLayout.defaults,
		left: [...(baseLayout.defaults.left ?? []), GitHubRepoLink()],
	},
}
