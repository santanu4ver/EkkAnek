import React from 'react';
import PropTypes from 'prop-types';
import {View, Text, NativeModules, Image, TouchableOpacity} from 'react-native';
import Icon from 'react-native-vector-icons/EvilIcons';
import Constants from '../utils/Constants';

import ImagePicker from 'react-native-image-crop-picker';

let currentImagesInListing = [];

const ImageStripImage = ({img}) =>
{
    renderImage = (image) =>
    {
        return <Image style={{flex: 1, width: null, height: null}} source={image} />
    }

    return (
        <View style={{width:null, flex: 1, height:30, marginBottom:6}}>{this.renderImage(img)}</View>
    );
}

class ImageStrip extends React.PureComponent 
{
    static propTypes = {
        updateFunc: PropTypes.func.isRequired,
        images: PropTypes.array,
        maxImageCount: PropTypes.number
    };

    pickMultiple() 
    {
        ImagePicker.openPicker({
          multiple: true,
          waitAnimationEnd: false,
          includeExif: true,
          includeBase64: true,
          maxFiles: this.props.maxImageCount - currentImagesInListing.length,
          compressImageMaxWidth: 500,
          compressImageMaxHeight: 500
        }).then(images => {
            var tmpImages = images.map(i => {
                return {uri: i.path, width: i.width, height: i.height, mime: i.mime, data: i.data};
            });

            // update local image listing
            currentImagesInListing = currentImagesInListing.concat(tmpImages);
            this.props.updateFunc(currentImagesInListing, 'images')
        }).catch();
    }

    render() 
    {
        //const {title, onPress, onPressIn, platform, testID} = this.props;

        return (
            <View style={{ marginTop: 10, marginLeft: 15, marginRight: 15 }}>
                {this.props.images ? this.props.images.map((i, index) => ((index < 3) ? <ImageStripImage key={i.uri} img={i}/> : null)) : null}
                <TouchableOpacity disabled={currentImagesInListing.length == 3} 
                    style={{height: 40, backgroundColor: Constants.themeYellowColor, borderRadius: 8}} 
                    onPress={() => this.pickMultiple()}>
                    <Icon name={'plus'} size={22}/>
                    <Text>Max 3 Images</Text>
                </TouchableOpacity>
            </View>
        );
    }
}

export default ImageStrip;