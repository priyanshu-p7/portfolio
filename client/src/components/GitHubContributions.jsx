import SectionHeading from './SectionHeading'

const githubUrl = 'https://github.com/priyanshu-p7'

export default function GitHubContributions() {
  return (
    <section className="contributions panel" aria-labelledby="contributions-title">
      <SectionHeading title="GitHub contributions" id="contributions-title" action={<a className="quiet-link" href={githubUrl} target="_blank" rel="noreferrer">View profile ↗</a>} />
      <a className="contribution-chart" href={githubUrl} target="_blank" rel="noreferrer" aria-label="Open Priyanshu's GitHub profile and contribution activity">
        <img src="https://ghchart.rshah.org/2f855a/priyanshu-p7" alt="Live contribution chart for GitHub user priyanshu-p7" loading="lazy" />
      </a>
      <p className="contribution-note">Public activity chart · provided from the GitHub username in the resume</p>
    </section>
  )
}
