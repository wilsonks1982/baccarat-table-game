import React, {Component} from 'react';
import {connect} from 'react-redux'; 

import { TabView,TabPanel } from 'primereact/tabview';
import { Button } from "primereact/button";

import BankingAccountTab from './banking/BankingAccountTab';
import TransactionsHistoryTab from './banking/TransactionsHistoryTab';
import { Container } from './style';


class BankingPage extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
		return <Container>
			<TabView activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel leftIcon="pi pi-fw pi-dollar" header="Cashier">
					<BankingAccountTab history={this.props.history}></BankingAccountTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Transaction History">
					<TransactionsHistoryTab></TransactionsHistoryTab>
				</TabPanel>

			</TabView>
		</Container>
	}
}

const mapStateToProps = (state) => {
	return {user: state.user}
};

export default connect(mapStateToProps)(BankingPage);