import React, {Component} from 'react';
import {StyleSheet, View, ScrollView, Dimensions} from 'react-native';

import ListingDetailsHeader from '../../components/details/ListingDetailsHeader';
import ListingDetailsMiddle from '../../components/details/ListingDetailsMiddle';

import {Navigation} from 'react-native-navigation';
import ScrollableTabView, {DefaultTabBar} from 'react-native-scrollable-tab-view';
import Descriptions from '../../components/details/Descriptions';
import Joinees from '../../components/details/Joinees';
import Constants from '../../utils/Constants';
import ConstantIcons from '../../utils/ConstantIcons';

let {width} = Dimensions.get('window');
let currentInPageTabIndex = -1;

class PostingDetails extends Component
{
  constructor(props)
  {
    super(props);
    this.rootStores = this.props.rootStores;

    this.isShowAsOwnerPost = this.rootStores.serviceCallsPlayground.loggedInUserDetails.id == this.props.post.authorId;
    this.isFavShowing = false;
    this.state = {
			tab0TabHeight: null,
			tab1TabHeight: null,
			heightAnim: null
		};

    this.onBodyScroll = this.onBodyScroll.bind(this);
    this.getTabHeight = this.getTabHeight.bind(this);
    this.onChangeTab = this.onChangeTab.bind(this);
    //this.props.navigator.setOnNavigatorEvent(this.onNavigatorEvent.bind(this));
  }

  componentDidMount()
  {
    /*Navigation.mergeOptions(this.props.componentId, {
      topBar: {
        background: {
          color: '#ffff00',
          component: {
            name: 'com.ekkanek.PostingDetailsNavbar',
            passProps: {
                onAuthorClick: this.viewAuthor,
                authorImage: this.props.post.authorImage,
                authorName: this.props.post.authorName
            }
          }
        }
      }
    });*/
    /*
    this.props.navigator.setStyle({
      navBarCustomView: PostingDetailsNavbar, //'com.ekkanek.PostingDetailsNavbar',
      navBarComponentAlignment: 'fill',
      navBarCustomViewInitialProps: {
        navigator: this.props.navigator,
        onAuthorClick: this.viewAuthor,
        authorImage: this.props.post.authorImage,
        authorName: this.props.post.authorName
      },
    });
    */
  }

  componentWillUnmount()
  {
    currentInPageTabIndex = -1;
  }

  onNavigatorEvent(event) 
  {
    if (event.type == 'NavBarButtonPress' && event.id == 'fav') 
    {
      console.warn('pressed fav');
    }
  }
  
  onChangeTab({ i, ref }) 
  {
    currentInPageTabIndex = i;
    this.forceUpdate();
    this.toggleFAB();
  }
  
  getTabHeight = (tabName, height) =>
  {
    if (currentInPageTabIndex == -1)
    {
      setTimeout(() => {
        if (tabName == 'descriptions') 
        {
          currentInPageTabIndex = 0;
          this.setState({tab0TabHeight: height+50});
        }
      }, 1000);
    }
    else
    {
      if (tabName === 'descriptions' && this.state.tab0TabHeight == null) 
      {
        currentInPageTabIndex = 0;
        this.setState({tab0TabHeight: height+50});
      }
      if (tabName === 'joinees') 
      {
        currentInPageTabIndex = 1;
        this.setState({ tab1TabHeight: height+50 });
      }
    }
	}

  viewAuthor = () =>
  {
		this.props.viewAuthor(this.props.post);
  }

  onBodyScroll(event) 
  {
    if (this.isFavShowing) return;

    const contentOffsetY = event.nativeEvent.contentOffset.y.toFixed();
    if (contentOffsetY > 300)
    {
      this.toggleFAB();
		}
  }

  toggleFAB = () => 
  {
    /*if (this.isFavShowing) {
      this.props.navigator.setButtons({
        fab: {}
      });
      this.isFavShowing = false;
    } 
    else if (currentInPageTabIndex < 1)
    {
      this.props.navigator.setButtons({
        fab: {
          collapsedId: 'fav',
          collapsedIcon: ConstantIcons.favIcon,
          expendedIcon: ConstantIcons.favIcon,
          backgroundColor: '#ff505c'
        }
      });
      this.isFavShowing = true;
    }*/
  };

  render() 
  {
    const { post } = this.props;

    let currentTabHeight;
    if (currentInPageTabIndex == -1) currentTabHeight = 100;
		if (currentInPageTabIndex === 0) currentTabHeight = this.state.tab0TabHeight;
    if (currentInPageTabIndex === 1) currentTabHeight = this.state.tab1TabHeight;

    return (
      <View style={styles.container}>
        <ScrollView style={{flex: 1}}
          onScroll={this.onBodyScroll.bind(this)}>
          <ListingDetailsHeader images={post.images} authorName={post.authorName} 
            authorImage={post.authorImage} nameActivity={post.nameActivity}
            eventId={post.id}/>
          <ListingDetailsMiddle isDateSpecific={post.isDateSpecific} numberInvitees={post.numberInvitees}
            costSharing={post.costSharing} sex={post.sex} isLimitedToContacts={post.isLimitedToContacts}
            startMonth={post.startMonth} startDate={post.startDate} endDate={post.endDate}
            locationOptions={post.locationOptions}/>
          <ScrollableTabView style={{marginTop: 20, height: currentTabHeight}} renderTabBar={() => 
              <DefaultTabBar activeTextColor={Constants.themeColor} underlineStyle={{height: 1, backgroundColor: Constants.themeColor}}/>
            }
            onChangeTab={this.onChangeTab}>
            <Descriptions tabLabel='Descriptions' value={post.description} getTabHeight={this.getTabHeight}/>
            <Joinees tabLabel='Joinees' value={post.description} getTabHeight={this.getTabHeight}
              showAsOwnerPost={this.isShowAsOwnerPost} eventId={post.id} rootStores={this.rootStores}/>
          </ScrollableTabView>
        </ScrollView>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff'
  }
});

module.exports = PostingDetails;