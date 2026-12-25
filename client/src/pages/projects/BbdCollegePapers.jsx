import { projects } from '../../data/projects'
import ProjectDetail from '../../components/ProjectDetail'

export default function BbdCollegePapers() {
  return <ProjectDetail project={projects.find((project) => project.id === 'bbd-college-papers')} />
}
