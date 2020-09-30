import React from 'react';
import BasePureComponent from '../../screens/core/BasePureComponent';
import PropTypes from 'prop-types';
import {StyleSheet, View, Text, Dimensions, Image, TouchableOpacity, Alert} from 'react-native';
import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { Linking } from '@aws-amplify/core';

class ProfileViewLightBox extends BasePureComponent
{
    static defaultProps = {
        authorImage: '',
        authorName: '',
        authorId: ''
    };

    static propTypes = {
        authorImage: PropTypes.string.isRequired,
        authorName: PropTypes.string.isRequired,
        authorId: PropTypes.string.isRequired
    };

    onCloseButtonClicked = () => 
    {
        
    }

    onEmailPress()
    {
        Alert.alert('Confirm', 'We still not have email support. This will open your default email client.',[
            {text: 'Confirm', onPress: () => Linking.openURL('mailto:support@domain.com?subject=mailsubject&body=mailbody')},
            {
                text: 'Cancel',
                style: 'cancel'
            }
        ]);
    }

    render() {
        return (
        <View style={styles.container}>
            <Image style={styles.image} source={{uri: this.props.authorImage}}/>
            <View style={{flex: 1, padding: 12}}>
                <Text style={{alignSelf:'center', fontSize: 22, color: '#000'}}>{this.props.authorName}</Text>
                <View style={{flexDirection: 'row', flex: 1, marginTop: 16}}>
                    <TouchableOpacity activeOpacity={0.9} style={{flex: 3.3, borderRightWidth: 1, borderColor: '#d3d3d3', alignItems: 'center', justifyContent: 'center'}}>
                        <Icon name={'list'} size={22}/>
                        <Text style={{marginTop: 6}}>Posts</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={0.9} style={{flex: 3.3, borderRightWidth: 1, borderColor: '#d3d3d3', alignItems: 'center', justifyContent: 'center'}}
                        onPress={this.onEmailPress.bind(this)}>
                        <Icon name={'envelope-open'} size={22}/>
                        <Text style={{marginTop: 6}}>Email</Text>
                    </TouchableOpacity>
                    <TouchableOpacity activeOpacity={0.9} style={{flex: 3.4, alignItems: 'center', justifyContent: 'center'}}>
                        <Icon name={'dislike'} size={22} color='red'/>
                        <Text style={{marginTop: 6}}>Report</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
        );
    }
}

const styles = StyleSheet.create({
  container: {
    width: Dimensions.get('window').width * 0.8,
    height: Dimensions.get('window').height * 0.5,
    backgroundColor: '#ffffff',
    borderRadius: 2,
    padding: 4,
    flexDirection: 'column',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'left',
    alignSelf: 'stretch',
    color: '#333333'
  },
  content: {
    marginTop: 8,
  },
  image: {
    alignSelf: 'stretch',
    height: 150
    }
});

module.exports = ProfileViewLightBox;