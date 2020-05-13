import React from "react";
import BasePureComponent from '../../screens/core/BasePureComponent';
import {
  StyleSheet,
  Text,
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  FlatList,
  View
} from "react-native";
import Autocomplete from "react-native-autocomplete-input";
import Icon from 'react-native-vector-icons/MaterialIcons';
import Constants from '../../utils/Constants';

let {width} = Dimensions.get('window');

class FormAutoCompletionList extends BasePureComponent 
{
  constructor(props) 
  {
      super(props);

      // generate suggestion array by filtering already
      // added items as tagsSelected
      const filteredSuggestions = [...this.props.suggestions];
      this.props.tagsSelected.forEach(suggestion => {
        filteredSuggestions.some((element, index) => {
          if (suggestion.key === element.key)
          {
            filteredSuggestions.splice(index, 1);
              return true;
          }
          return false;
        });
      });

      this.state = {
        query: "",
        tagsSelected: [...this.props.tagsSelected],
        suggestions: filteredSuggestions
      };
  }

  componentWillUnmount()
  {
    this.props.updateFunc(this.state.tagsSelected, this.props.fieldName);
  }

  handleDelete = index => {
    //'splice' seems do not auto-update state as 'push' can do
    const tagsSelected = [...this.state.tagsSelected];
    const removed = tagsSelected.splice(index, 1);
    this.setState({tagsSelected});

    // add back to suggestion again
    this.state.suggestions.push(removed[0]);
  }

  handleAddition = contact => {
    // remove added item so it'll not appear in suggestion anymore
    // to reduce chance of same key warning
    this.state.suggestions.splice(this.state.suggestions.findIndex(function(item) {
      return item === contact;
    }), 1)
    
    //suggestion clicked, push it to our tags array
    this.state.tagsSelected.push(contact);
  }

  renderItem = (item, index) => {
    return (
      <View style={{width: width, flexDirection: 'row', alignItems:'center', justifyContent: 'space-between', 
              paddingLeft: 10, paddingRight:10, height: 40, borderBottomColor: '#ffffff', borderBottomWidth: 1}}>
        <Text style={{fontSize: 15}}>{item.label}</Text>
        <TouchableWithoutFeedback onPress={() => this.handleDelete(index)}>
          <Icon name={'close'} size={20}/>
        </TouchableWithoutFeedback>
      </View>
    );
  };

  handleInput = text => {
    if (this.submitting) return;
    if (this.props.allowBackspace) {
      //TODO: on ios, delete last tag on backspace event && empty query
      //(impossible on android atm, no listeners for empty backspace)
    }
    if (this.props.onChangeText) return this.props.onChangeText(text);
    if (
      this.props.createTagOnSpace &&
      this.props.onCustomTagCreated &&
      text.length > 1 &&
      text.charAt(text.length - 1) === " "
    ) {
      this.setState({ query: "" });
      return this.props.onCustomTagCreated(text.trim());
    } else if (this.props.createTagOnSpace && !this.props.onCustomTagCreated) {
      console.error(
        "When enabling createTagOnSpace, you must provide an onCustomTagCreated function"
      );
    }

    if (text.charAt(text.length - 1) === "\n") {
      return; // prevent onSubmit bugs
    }

    this.setState({ query: text });
  };

  filterData = query => {
    if (!query || query.trim() == "" || !this.state.suggestions) {
      return;
    }
    if (this.props.filterData) {
      return this.props.filterData(query);
    }
    let suggestions = this.state.suggestions;
    let results = [];
    query = query.toUpperCase();
    suggestions.forEach(i => {
      if (i.label.toUpperCase().includes(query)) {
        results.push(i);
      }
    });
    return results;
  };

  onSubmitEditing = () => {
    const { query } = this.state;
    if (!this.props.onCustomTagCreated || query.trim() === "") return;
    this.setState({ query: "" }, () => this.props.onCustomTagCreated(query));

    // prevents an issue where handleInput() will overwrite
    // the query clear in some circumstances
    this.submitting = true;
    setTimeout(() => {
      this.submitting = false;
    }, 30);
  };

  addTag = tag => {
    this.handleAddition(tag);
    this.setState({ query: "" });
  };

  render() {
    const { query } = this.state;
    const data = this.filterData(query);

    return (
      <View style={styles.FormAutoCompletionList}>
        <FlatList style={{flex: 1, backgroundColor: Constants.themeYellowColor, position: "absolute", top: 40}}
                          data={this.state.tagsSelected}
                          removeClippedSubviews={true}
                          renderItem={({item, index}) => {
                              return this.renderItem(item, index)
                          }}/>
        <Autocomplete
          data={data}
          controlled={true}
          placeholder={this.props.placeholder}
          defaultValue={query}
          value={query}
          onChangeText={text => this.handleInput(text)}
          onSubmitEditing={this.onSubmitEditing}
          multiline={true}
          autoFocus={this.props.autoFocus === false ? false : true}
          renderItem={suggestion => (
            <TouchableOpacity onPress={e => this.addTag(suggestion)} style={{height: 40, borderBottomColor: '#cccccc', borderBottomWidth: .5,
                paddingRight: 10, paddingLeft: 10, justifyContent:'center'}}>
              {this.props.renderSuggestion ? (
                this.props.renderSuggestion(suggestion)
              ) : (
                <Text>{suggestion.label}</Text>
              )}
            </TouchableOpacity>
          )}
          inputContainerStyle={
            this.props.inputContainerStyle || styles.inputContainerStyle
          }
          style={{ backgroundColor: "#efeaea", position: "absolute", top: -4, width: width }}
          {...this.props}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  FormAutoCompletionList: {
    flex: 1,
    backgroundColor: '#f5fcff'
  },
  tags: {
    width: 300,
    height: 30
  },
  tag: {
    backgroundColor: "rgb(244, 244, 244)",
    justifyContent: "center",
    alignItems: "center",
    height: 30,
    marginLeft: 5,
    borderRadius: 30,
    padding: 8
  },
  inputContainerStyle: {
    borderRadius: 0,
    paddingLeft: 5,
    height: 40,
    width: width,
    justifyContent: "center",
    borderColor: "transparent",
    alignItems: "stretch",
    backgroundColor: "#efeaea"
  },
  containerStyle: {
    minWidth: 200,
    maxWidth: 300
  }
});

module.exports = FormAutoCompletionList;