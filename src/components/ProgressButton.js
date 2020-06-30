import React from 'react';
import PropTypes from 'prop-types';
import {Text, ActivityIndicator, View, TouchableOpacity} from 'react-native';

class ProgressButton extends React.PureComponent 
{
    static propTypes = 
    {
        onPress: PropTypes.func.isRequired,
        label: PropTypes.string.isRequired,
        buttonStyle: PropTypes.object,
        fontStyle: PropTypes.object
    };

    constructor(props)
    {
        super(props);

        this.state = {
            isLoading: this.props.disabled
        };
    }

    setLoading(value)
    {
        this.setState({isLoading: value});
    }

    render() 
    {
        return (
            <View style={{width: null, flex: 1}}>
                <TouchableOpacity style={{width: null, flex: 1, backgroundColor:this.state.isLoading ? '#CCCCCC' : this.props.buttonStyle.backgroundColor}}
            onPress={() => this.props.onPress()} enabled={!this.state.isLoading}>
                    <Text style={this.props.fontStyle}>{this.props.label}</Text>
                    {this.state.isLoading ? <ActivityIndicator size="large" color="#ffffff" style={{position: 'absolute', top: 4, right: 5, opacity: 0.8}}/> : null}
                </TouchableOpacity>
            </View>
        );
    }
}

export default ProgressButton;