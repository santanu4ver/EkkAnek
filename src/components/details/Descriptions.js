import React from 'react';
import {
	Text,
	View
} from 'react-native';
import BasePureComponent from '../../screens/core/BasePureComponent';
import JoinAppStyles from '../../styles/JoinAppStyles';

class Descriptions extends BasePureComponent 
{
	render() {
		return (
			<View onLayout={(event) => {
				var {height} = event.nativeEvent.layout;
                this.props.getTabHeight('descriptions', height);
              }}>
				<Text style={[JoinAppStyles.formMessage, {color: '#000'}]}>{this.props.value}</Text>
			</View>
		);
	}
};

export default Descriptions;