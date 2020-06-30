import React from "react";
import {Text, View, Image} from "react-native";
import CheckBox from '@react-native-community/checkbox';
import BasePureComponent from '../../screens/core/BasePureComponent';

export default class JoineesRenderer extends BasePureComponent
{
    constructor(props) 
    {
        super(props);
        this.state = 
        {
          isSelected: false
        };
    }

    toggleSwitch() 
    {
        this.setState({isSelected: !this.state.isSelected});
        this.props.onJoineeSelectionChange(this.props.data);
    }

    render()
    {
        const { data } = this.props;
        return(
            <View style={styles.outerContainer}>
                <View style={styles.container}>
                    {<Image style={styles.image} source={{uri: data.authorImage}}/>}
                    <Text style={{color: '#000', fontSize: 15, flex: 1}}>{data.authorName}</Text>
                    {this.props.showAsOwnerPost ? <CheckBox value={this.state.isSelected} style={{borderColor: '#999999', marginRight: 10}} onChange={() => this.toggleSwitch()}/> : null}
                </View>
                <View style={styles.line}></View>
            </View>
        );
    }
}
const styles = {
    outerContainer:{
        flex:1,
        alignItems:'stretch',
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: "white",
        alignItems: 'center',
        padding:10
    },
    image: {
        height: 30,
        width: 30,
        borderWidth: 4,
        borderColor: '#999999',
        marginRight: 16,
        marginLeft: 6
    },
    line: {
        height: 1,
        backgroundColor: "#d3d3d3"
    }
}