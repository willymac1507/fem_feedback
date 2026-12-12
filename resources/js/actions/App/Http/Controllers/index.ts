import DashboardController from './DashboardController'
import CommentController from './CommentController'
import RequestController from './RequestController'
import RoadmapController from './RoadmapController'
import Settings from './Settings'

const Controllers = {
    DashboardController: Object.assign(DashboardController, DashboardController),
    CommentController: Object.assign(CommentController, CommentController),
    RequestController: Object.assign(RequestController, RequestController),
    RoadmapController: Object.assign(RoadmapController, RoadmapController),
    Settings: Object.assign(Settings, Settings),
}

export default Controllers