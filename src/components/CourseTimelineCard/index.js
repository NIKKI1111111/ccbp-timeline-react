// Write your code here
import './index.css'
import {AiFillClockCircle} from 'react-icons/ai'

const CourseTimelineCard = props => {
  const {cardDetails} = props
  const {courseTitle, duration, description, tagsList} = cardDetails

  return (
    <div>
      <div>
        <h1>{courseTitle}</h1>
        <div>
          <AiFillClockCircle />
          <p>{duration}</p>
        </div>
      </div>

      <p>{description}</p>

      <ul>
        {tagsList.map(each => (
          <p key={each.name}>{each.name}</p>
        ))}
      </ul>
    </div>
  )
}

export default CourseTimelineCard
