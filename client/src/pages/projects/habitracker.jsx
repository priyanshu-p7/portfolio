import { projects } from '../../data/projects'
import ProjectDetail from '../../components/ProjectDetail'

export default function habitracker() {
  return <ProjectDetail project={projects.find((project) => project.id === 'habitracker')} />
}
