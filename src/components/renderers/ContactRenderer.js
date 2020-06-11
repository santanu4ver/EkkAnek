import React from "react";
import {Text, View,Image, TouchableOpacity} from "react-native";
import BasePureComponent from '../../screens/core/BasePureComponent';
import Constants from "../../utils/Constants";
import {format} from 'date-fns';
import { CheckBox } from "native-base";
import Utils from "../../utils/Utils";

export default class ContactRenderer extends BasePureComponent 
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
        this.props.onContactSelectionChange(this.props.data);
        this.setState({isSelected: !this.state.isSelected});
    }

    render()
    {
        const { data } = this.props;
        
        return(
            <View style={styles.outerContainer}>
                <View style={styles.container}>
                    <View style={styles.sub_container}>
                        {<Image style={styles.image} source={{uri: data.thumbnailPath ? data.thumbnailPath : Utils.getRandomProfileImage()}}/>}
                        <View style={{flex: 1}}>
                            <Text style={styles.title} numberOfLines={3}>{data.givenName +' '+ data.familyName}</Text>
                            <Text style={{fontSize: 15}} numberOfLines={3}>{data.emailAddresses[0].email}</Text>
                        </View>
                    </View>
                    <View style={{width: 30, marginRight:16, justifyContent: 'center'}}>
                        <CheckBox checked={this.state.isSelected} onPress={() => this.toggleSwitch()}/>
                    </View>
                </View>
                <View style={styles.line}></View>
            </View>
        );
    }
}

const styles = {
    outerContainer:{
        flex:1,
        alignItems:'stretch'
    },
    container: {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: "white"
    },
    sub_container: {
        flex: 1,
        flexDirection: 'row',
        marginLeft: 15,
        marginTop: 10,
        marginRight: 10,
        marginBottom: 10
    },
    title: {
        paddingRight: 10, 
        flex: 1,
        color: '#000',
        fontSize: 17
    },
    image: {
        height: 50,
        width: 50,
        marginRight: 16,
        borderRadius: 30
    },
    line: {
        height: .5,
        marginLeft: 78,
        backgroundColor: "#CCCCCC"
    }
}