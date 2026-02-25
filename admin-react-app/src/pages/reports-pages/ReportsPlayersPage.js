import React, {Component} from 'react';
import {connect} from 'react-redux'; 

import { TabView,TabPanel } from 'primereact/tabview';


class ReportsPlayersPage extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
		return <div>
			<TabView activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel header="Dashboard">
					Players Reports Dashboard Tab Content
				</TabPanel>
			</TabView>
		</div>
	}
}

const mapStateToProps = (state) => {
	return {user: state.user}
};

export default connect(mapStateToProps)(ReportsPlayersPage);