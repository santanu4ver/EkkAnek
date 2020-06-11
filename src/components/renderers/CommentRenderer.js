import React from "react";
import {Text, View,Image} from "react-native";
import BasePureComponent from '../../screens/core/BasePureComponent';
import {format} from 'date-fns';

export default class CommentRenderer extends BasePureComponent
{
    render()
    {
        const { data } = this.props;
        return(
            <View style={styles.outerContainer}>
                <View style={styles.container}>
                    {<Image style={styles.image} source={{uri: data.authorImage}}/>}
                    <View style={{flex: 1}}>
                        <Text style={{color: '#000'}}>{data.content}</Text>
                        <Text style={{textAlign:'right', fontWeight: '700', marginTop: 10, fontSize: 12}}>{format(data.createdAt, 'DD/MM/YYYY hh:MM A')}</Text>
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
        justifyContent: 'space-between',
        backgroundColor: "white",
        alignItems: 'center',
        padding:16
    },
    image: {
        height: 40,
        width: 40,
        marginRight: 16,
        borderRadius: 30
    },
    line: {
        height: 1,
        backgroundColor: "#d3d3d3"
    }
}