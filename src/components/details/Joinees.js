import React from 'react';
import {
	Text,
	View,
	FlatList
} from 'react-native';
import { inject, observer } from 'mobx-react'
import JoineesRenderer from '../../components/renderers/JoineesRenderer';
import PropTypes from 'prop-types';
import Constants from '../../utils/Constants';
import Loader from '../../components/Loader';
import ProgressButton from '../../components/ProgressButton';

const styles = 
{
	buttonRow: {
		flexDirection: 'row',
		width: null,
		justifyContent: 'space-around',
		margin:10
	}
}

class Joinees extends React.Component
{
	static defaultProps = {
        showAsOwnerPost: false
	};
	
	static propTypes = {
		showAsOwnerPost: PropTypes.bool.isRequired
	};

	constructor(props)
	{
		super(props);
		this.rootStores = this.props.rootStores;

		this.isDataFetchedOnce = false;
		this.selectedJoinees = [];
		this.state = {
			dataProvider: [],
			refreshing: true
		};
	}

	componentWillUnmount()
	{
		this.selectedJoinees = null;
	}

	async getJoinees()
	{
		const joinees = await this.rootStores.serviceCallsPlayground.getJoineesByEvent(this.props.eventId);
		this.setState({dataProvider: joinees.data.getJoineesByEvent.items, refreshing: false});
		this.updateHeight(false);
	}

	async onJoinInRequest()
	{
		let data = {
			eventId: this.props.eventId,
			authorId: this.rootStores.serviceCallsPlayground.loggedInUserDetails.id, 
			authorName: this.rootStores.serviceCallsPlayground.loggedInUserDetails.name, 
			authorImage: this.rootStores.serviceCallsPlayground.loggedInUserDetails.image
		};
		
		this.refs['joinButton'].setLoading(true);
		const newJoinee = await this.rootStores.serviceCallsPlayground.addJoineeToEvent(data);
		this.refs['joinButton'].setLoading(false);

		if (this.state.dataProvider.length == 0) this.setState({dataProvider: [...this.state.dataProvider, newJoinee.data.addJoineeToEvent]});
		else this.state.dataProvider.push(newJoinee.data.addJoineeToEvent);
		this.updateHeight(false);
	}

	async onDeleteRequest()
	{
		let idJoinees = this.selectedJoinees.map(item => {
			return item.id;
		});

		this.refs['rmoveJoineeButton'].setLoading(true);
		const deletedJoinees = await this.rootStores.serviceCallsPlayground.deleteJoinee(idJoinees);

		const currentJoinees = [...this.state.dataProvider];
		deletedJoinees.data.deleteJoinee.forEach(joinee => {
			currentJoinees.some((element, index) => {
			if (joinee.id === element.id)
			{
				currentJoinees.splice(index, 1);
				return true;
			}
			return false;
			});
		});

		this.refs['rmoveJoineeButton'].setLoading(false);
		this.setState({dataProvider: currentJoinees});
		this.updateHeight(false);
	}

	updateHeight = (isCalledByLayoutChange) =>
	{
		if (isCalledByLayoutChange && this.isDataFetchedOnce) return;

		let computedHeight = (this.state.dataProvider.length > 0) ? (this.state.dataProvider.length * 51) + 60 : 111;
		this.props.getTabHeight('joinees', computedHeight);
	}
	
	renderJoineesRow(item)
	{
		return <JoineesRenderer key={item.id} data={item} showAsOwnerPost={this.props.showAsOwnerPost} onJoineeSelectionChange={this.onJoineeSelectionChange}/>;
	}

	renderButtonsUI = () =>
	{
		if (this.props.showAsOwnerPost)
		{
			const hasJoinee = this.state.dataProvider.length > 0;

			return <View style={{flex: 1, flexDirection:'row'}}>
					<ProgressButton ref="rmoveJoineeButton" disabled={!hasJoinee} buttonStyle={{backgroundColor:Constants.themeColor, flex: 1, marginRight: 4}}
				onPress={() => this.onDeleteRequest()} label="Remove Joinee(s)" fontStyle={{color:Constants.themeYellowColor, fontWeight:'bold'}}/>
					<ProgressButton ref="sendEmailButton" disabled={!hasJoinee} buttonStyle={{backgroundColor:Constants.themeColor, flex: 1, marginLeft: 4}}
				onPress={() => this.onEmailRequest()} label="Send Email" fontStyle={{color:Constants.themeYellowColor, fontWeight:'bold'}}/>
				</View>;
		}
		else
		{
			return <ProgressButton ref="joinButton" disabled={false} buttonStyle={{backgroundColor:Constants.themeColor, flex: 1}}
				onPress={() => this.onJoinInRequest()} label="Let Me Join Too" fontStyle={{color:Constants.themeYellowColor, fontWeight:'bold'}}/>
		}
	}

	onEmailRequest()
	{
		//this.refs['sendEmailButton'].setLoading(true);
	}

	updateButtonState = () =>
	{
		this.refs['joinButton'].setLoading(true);
	}

	onFirstDataRequest()
	{
		if (this.isDataFetchedOnce) return;
		this.isDataFetchedOnce = true;
		setTimeout(() => {
			this.getJoinees();
		}, 1000);
	}

	onJoineeSelectionChange = (joinee) =>
	{
		if (this.selectedJoinees.indexOf(joinee) == -1) this.selectedJoinees.push(joinee);
		else this.selectedJoinees.splice(this.selectedJoinees.indexOf(joinee), 1);
	}

	getInitialContent = () =>
	{
		if (this.state.refreshing)
		{
			return <View style={{height: 51}}><Loader size="large"/></View>;
		}
		else if (!this.state.refreshing && this.state.dataProvider.length == 0)
		{
			return <View style={{height: 51, alignItems: 'center', justifyContent: 'center'}}><Text style={{fontSize: 15}}>Be the first to join</Text></View>;
		}
		else
		{
			return <FlatList style={{flex: 1}}
						data={this.state.dataProvider}
						renderItem={({item}) => {
							return this.renderJoineesRow(item)
						}}
						keyExtractor={(item, index) => index.toString()}/>;
		}         
	}

	render() 
	{
		return (
			<View style={{flex: 1}}>
				{this.getInitialContent()}
				<View style={styles.buttonRow}
					onLayout={(event) => {
						this.updateHeight(true);
						this.onFirstDataRequest();
					}}>
					{this.renderButtonsUI()}
				</View>
			</View>
		);
	}
};

export default Joinees;