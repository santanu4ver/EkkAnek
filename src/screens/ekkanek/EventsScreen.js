const React = require('react');

import { Navigation } from 'react-native-navigation';
import { observer } from 'mobx-react';
import { Component } from 'react';
const { RecyclerListView, LayoutProvider, DataProvider } = require('recyclerlistview');
import { View, Text, Dimensions, ActivityIndicator, RefreshControl } from 'react-native';
import PostingEntryRenderer from '../../components/renderers/PostingEntryRenderer';
import Utils from '../../utils/Utils';
import Loader from '../../components/Loader';
import Constants from '../../utils/Constants';

const styles = 
{
  root: {
    flex: 1,
    backgroundColor: '#f5fcff'
  },
  h1: {
    fontSize: 24,
    textAlign: 'center',
    margin: 10
  },
  h2: {
    fontSize: 12,
    textAlign: 'center',
    margin: 10
  },
  footer: {
    fontSize: 10,
    color: '#888',
    marginTop: 10
  }
}

let {width} = Dimensions.get('window');

@observer
class EventsScreen extends Component
{
    constructor(props) 
    {
      super(props);
      this.rootStores = this.props.rootStores;

      this.state = {
        dataProvider: new DataProvider((r1, r2) => {
          return r1 !== r2;
        }),
        images: [],
        count: 0,
        viewType: 0,
        refreshing: false
      };
      this.inProgressNetworkReq = false;
      this.isLoadingFirstTime = true;
      this._layoutProvider = new LayoutProvider(() => {
          return 'JOINPOSTING'; //Since we have just one view type
          },
          (type, dim) => {
            dim.width = width;
            dim.height = 120;
          }
      );

      this.renderRow = this.renderRow.bind(this);
      this.renderFooter = this.renderFooter.bind(this);
      this.handleListEnd = this.handleListEnd.bind(this);
      this.viewPost = this.viewPost.bind(this);
    }

    componentDidMount()
    {
      this.getFreshPostings();
    }

    async getFreshPostings()
    {
      const postings = await this.rootStores.serviceCallsPlayground.getPostings();
      this.isLoadingFirstTime = false;
      this.updateStatePostingList(postings);
    }

    async fetchMorePostings()
    {
      const postings = await this.rootStores.serviceCallsPlayground.getMorePostings(this.nextToken);
      this.updateStatePostingList(postings);
    }

    updateStatePostingList = (postings) =>
    {
      this.nextToken = postings.data.listEvents.nextToken;
      this.inProgressNetworkReq = false;
      if (postings.data.listEvents.items.length == 0) 
      {
        this.setState({dataProvider:[]});
        return;
      }

      const tempData = ((this.state.dataProvider._data.length > 0) && !this.isRefreshCall) ? 
          this.state.dataProvider._data.concat(postings.data.listEvents.items) : postings.data.listEvents.items;
      this.setState({dataProvider:this.state.dataProvider.cloneWithRows(
        tempData
      )});

      this.isRefreshCall = false;
    }

    renderRow(type, data)
    {
        if (data) return <PostingEntryRenderer data={data} viewPost={this.viewPost} viewAuthor={this.viewAuthor}/>;
        else return null;
    }

    renderFooter()
    {
      return this.inProgressNetworkReq
        ? <ActivityIndicator
            style={{ margin: 10 }}
            size="large"
            color={Constants.themeYellowColor}
          />
        : null;
    }

    handleListEnd()
    {
      // Note: For some reason 'onEndReached' gets
      // called by RecycleListView at beginning
      // which results unintended call for more data;
      // to overcome this following patch will help
      if (!this.isListScrolled) return;

      if (this.inProgressNetworkReq || (this.nextToken == null)) return;

      this.inProgressNetworkReq = true;
      this.fetchMorePostings();

      //This is necessary to ensure that activity indicator inside footer gets rendered
      this.setState({});
    }

    onListOnScroll = () =>
    {
      this.isListScrolled = true;
    }

    viewPost(post) 
    {
      Navigation.push(this.props.componentId, {
        component: {
          name: 'com.ekkanek.PostingDetails',
          passProps: {
            post: post, 
            viewAuthor: this.viewAuthor,
            rootStores: this.rootStores
          },
          options: {
            topBar: {
              visible: true,
              background: {
                color: '#ffff00'
              },
              rightButtons: [
                {
                  id: 'profileButtonView',
                  component: {
                    name: 'com.ekkanek.PostingDetailsNavbar',
                    alignment: 'fill',
                    passProps: {
                      onAuthorClick: this.viewAuthor,
                      authorImage: post.authorImage,
                      authorName: post.authorName
                    }
                  }
                }
              ]
            }
          }
        }
      });
      /*this.props.navigator.push({
        screen: 'com.ekkanek.PostingDetails',
        passProps: {post: post, viewAuthor: this.viewAuthor},
        navigatorStyle: {
          navBarBackgroundColor: Constants.themeColor,
          navBarTextColor: Constants.themeYellowColor,
          navBarButtonColor: Constants.themeYellowColor,
          navBarTextFontSize: 22
        },
        navigatorButtons: {
          leftButtons: [{}]
        }
      });*/
    }

    viewAuthor = (post) =>
    {
      //Utils.viewAuthor(this.props.navigator, post.authorId, post.authorName, post.authorImage);
    }

    getInitialContent = () =>
    {
      if (this.isLoadingFirstTime)
      {
        return <View style={{flex: 1}}><Loader size="large"/></View>;
      }
      else if (!this.isLoadingFirstTime && this.state.dataProvider.length == 0)
      {
        return <View style={{flex: 1, alignItems: 'center', justifyContent: 'center'}}><Text style={{fontSize: 15}}>People left us.</Text></View>;
      }
      else
      {
        return <RecyclerListView rowRenderer={this.renderRow} renderFooter={this.renderFooter} 
                  dataProvider={this.state.dataProvider}
                  onEndReached={this.handleListEnd} onScroll={this.onListOnScroll}
                  layoutProvider={this._layoutProvider}
                  scrollViewProps={{refreshControl: <RefreshControl refreshing={this.state.refreshing} onRefresh={this.onRefresh}/>}}/>;
      }        
    }

    render()
    {
        return (
            <View style={styles.root}>
              {this.getInitialContent()}
            </View>
        );
    }
}

module.exports = EventsScreen;