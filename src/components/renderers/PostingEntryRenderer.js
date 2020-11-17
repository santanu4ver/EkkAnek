import React from "react";
import {Text, View,Image, TouchableOpacity} from "react-native";
import BasePureComponent from '../../screens/core/BasePureComponent';
import Constants from "../../utils/Constants";
import {format} from 'date-fns';

class PostingEntryRenderer extends BasePureComponent 
{
    constructor(props)
    {
        super(props);

        this.onProfilePress = this.onProfilePress.bind(this);
        this.onViewPost = this.onViewPost.bind(this);
    }

    getMoreInfo(data)
    {
        var fullText;
        fullText = (data.isLimitedToContacts == 'Anyone') ? 'Open' : 'Friends First';
        fullText += ', '+ data.sex;
        fullText += '\nRequire: '+ data.numberInvitees +' People';
        return fullText;
    }

    onProfilePress()
    {
        this.props.viewAuthor(this.props.data);
    }

    onViewPost()
    {
        this.props.viewPost(this.props.data);
    }

    getDateLineFirst(data)
    {
        if (data.isDateSpecific) return this.eventMonth;
        return format(data.startMonth, 'yyyy');
    }

    getDateLineSecond(data)
    {
        if (data.isDateSpecific) return format(data.startDate, 'dd');
        return this.eventMonth;
    }

    render()
    {
        const { data } = this.props;

        // convert date-string to date before using with 'format'
        if (data.startMonth && typeof(data.startMonth) === 'string' && data.startMonth != 'null')
        {
            data.startMonth = new Date(data.startMonth);
        }
        if (data.startDate && typeof(data.startDate) === 'string' && data.startDate != 'null')
        {
            data.startDate = new Date(data.startDate);
        }
        this.eventMonth = data.isDateSpecific ? format(data.startDate, 'mm').toUpperCase() : format(data.startMonth, 'mm').toUpperCase();
        
        return(
            <View style={styles.outerContainer}>
                <TouchableOpacity activeOpacity={0.9} style={{flex: 1}} onPress={this.onViewPost}>
                    <View style={styles.container}>
                        <View style={styles.sub_container}>
                            <TouchableOpacity activeOpacity={0.9} onPress={this.onProfilePress}>
                                {<Image style={styles.image} source={{uri: data.authorImage}}/>}
                            </TouchableOpacity>
                            <View style={{flex: 1}}>
                                <Text style={styles.title} numberOfLines={3}>{data.nameActivity}</Text>
                                <Text numberOfLines={2} style={{fontWeight: '400'}}>{this.getMoreInfo(data)}</Text>
                            </View>
                        </View>
                        <View style={{width: 80, height: 120, backgroundColor:Constants.themeColor, alignItems:'center', justifyContent: 'center'}}>
                            <Text style={{color: '#fff', fontSize: 14, fontWeight: '500'}}>{this.getDateLineFirst(data)}</Text>
                            <Text style={{color: Constants.themeYellowColor, fontSize: 24, fontWeight: '400'}}>{this.getDateLineSecond(data)}</Text>
                            <Text style={{color: '#fff', fontSize: 12}}>{data.type.toUpperCase()}</Text>
                        </View>
                    </View>
                </TouchableOpacity>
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

export default PostingEntryRenderer;