import React, {Component} from 'react';
import {connect} from 'react-redux'; 


import { TabView,TabPanel } from 'primereact/tabview';
import GamesSettingsTab from './game-management-pages/GamesSettingsTab';
import ActivityHistoryTab from './game-management-pages/ActivityHistoryTab';


class GameManagementPage extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
		return <div style={{padding: '60px 0px 0px 60px' }}>
			<TabView activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel leftIcon="pi pi-fw pi-cog" header="Games Settings">
					<GamesSettingsTab  wSocket={this.props.wSocket}></GamesSettingsTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Activity History">
					<ActivityHistoryTab></ActivityHistoryTab>
				</TabPanel>
			</TabView>
		</div>
	}
}

const mapStateToProps = (state) => {
	return {user: state.user}
};

export default connect(mapStateToProps)(GameManagementPage);