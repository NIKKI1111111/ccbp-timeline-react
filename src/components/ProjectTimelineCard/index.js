// Write your code here
import './index.css'
import {AiFillCalendar} from 'react-icons/ai'

const ProjectTimelineCard = props => {
  const {cardDetails} = props
  const {imageUrl, projectTitle, duration, description, projectUrl} =
    cardDetails
  return (
    <div>
      <img src={imageUrl} alt="project" />
      <div>
        <h1>{projectTitle}</h1>
        <div>
          <AiFillCalendar />
          <p>{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noopener noreferrer">
        VISIT
      </a>
    </div>
  )
}
export default ProjectTimelineCard
