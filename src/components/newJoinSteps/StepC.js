import React from 'react';
import PropTypes from 'prop-types';
import Styles from '../../styles/JoinAppStyles';
import FormTextArea from '../forms/FormTextArea';

const { Dimensions, View, Text } = require('react-native');

let {height} = Dimensions.get('window');

class StepC extends React.PureComponent
{
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        description: PropTypes.string
    };

    render() 
    {
        return (
            <View>
                <Text style={Styles.formHeader}>Complete With an Itinerary</Text>
                <FormTextArea fieldName={'description'} fieldLabel={'Description'}
                    fieldPlaceholder={'Provide enough details for the event'}
                    updateFunc={this.props.updateFunc} textHeight={height-274}/>
            </View>
        );
    }
}

export default StepC;