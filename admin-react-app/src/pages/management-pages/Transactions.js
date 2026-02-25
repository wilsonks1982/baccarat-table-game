import React, {Component} from 'react';
import {connect} from 'react-redux'; 
import { applySpec } from 'ramda';

import { TabView,TabPanel } from 'primereact/tabview';

import LiveHistoryTab from '../live/LiveHistoryTab';
import { betTransactionsSelector, cashierTransactionsSelector, noWinTransactionsSelector, winTransactionsSelector } from '../../store/selectors';
import { Container } from './style';


class Transactions extends Component {

	constructor() {
        super();
        this.state = {
			activeIndex: 0,
		};
    }

	render() {
		return <Container>
			<TabView activeIndex={this.state.activeIndex} onTabChange={(e) => this.setState({activeIndex: e.index})}>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Banking">
					<LiveHistoryTab transactions={this.props.cashierTransactions}></LiveHistoryTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Bets">
					<LiveHistoryTab transactions={this.props.betTransactions}></LiveHistoryTab>
				</TabPanel>
				<TabPanel leftIcon="pi pi-fw pi-list" header="Wins">
					<LiveHistoryTab transactions={this.props.winTransactions}></LiveHistoryTab>
				</TabPanel>
				{/* <TabPanel leftIcon="pi pi-fw pi-list" header="Lost">
					<LiveHistoryTab transactions={this.props.noWinTransactions}></LiveHistoryTab>
				</TabPanel> */}


			</TabView>
		</Container>
	}
}



const mapStateToProps = applySpec({
    cashierTransactions: cashierTransactionsSelector,
	betTransactions: betTransactionsSelector,
	winTransactions: winTransactionsSelector,
	noWinTransactions: noWinTransactionsSelector,
  });

export default connect(mapStateToProps)(Transactions);