// Write your code here
import {Component} from 'react'
import {Chrono} from 'react-chrono'
import './index.css'
import ProjectTimelineCard from '../ProjectTimelineCard'
import CourseTimelineCard from '../CourseTimelineCard'

class TimelineView extends Component {
  render() {
    const {timelineItemsList} = this.props

    const chronoItems = timelineItemsList.map(each => ({
      title: each.title,
    }))

    return (
      <div>
        <h1>MY JOURNEY OF CCBP 4.0</h1>

        <Chrono mode="VERTICAL_ALTERNATING" items={chronoItems}>
          {timelineItemsList.map(each => {
            switch (each.categoryId) {
              case 'COURSE':
                return <CourseTimelineCard key={each.id} cardDetails={each} />

              case 'PROJECT':
                return <ProjectTimelineCard key={each.id} cardDetails={each} />

              default:
                return null
            }
          })}
        </Chrono>
      </div>
    )
  }
}

export default TimelineView
