import { projects } from '../../data/projects'
import ProjectDetail from '../../components/ProjectDetail'

export default function AiResumeAnalyser() {
  return <ProjectDetail project={projects.find((project) => project.id === 'ai-resume-analyser')} />
}
