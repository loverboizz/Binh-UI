import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View } from 'react-native';
import { Home, PieChart, Grid, BarChart3, User } from 'lucide-react-native';

import SplashScreen from '../screens/Splash/SplashScreen';
import OnboardingScreen from '../screens/Splash/OnboardingScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import CreateAccountScreen from '../screens/Auth/CreateAccountScreen';
import HomeScreen from '../screens/Home/HomeScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import AllUtilitiesScreen from '../screens/Profile/AllUtilitiesScreen';
import ProfileDetailScreen from '../screens/Profile/ProfileDetailScreen';
import EditProfileScreen from '../screens/Profile/EditProfileScreen';
import SmartWalletScreen from '../screens/Profile/SmartWalletScreen';
import SendMoneyScreen from '../screens/Profile/SendMoneyScreen';
import SendMoneyAmountScreen from '../screens/Profile/SendMoneyAmountScreen';
import SendMoneySuccessScreen from '../screens/Profile/SendMoneySuccessScreen';
import SmartWalletHistoryScreen from '../screens/Profile/SmartWalletHistoryScreen';
import TransactionDetailScreen from '../screens/Profile/TransactionDetailScreen';
import SmartWalletStatisticsScreen from '../screens/Profile/SmartWalletStatisticsScreen';

import FastFoodScreen from '../screens/FastFood/FastFoodScreen';
import FoodSearchScreen from '../screens/FastFood/FoodSearchScreen';




import RestaurantDetailScreen from '../screens/FastFood/RestaurantDetailScreen';
import FoodDetailScreen from '../screens/FastFood/FoodDetailScreen';
import CartScreen from '../screens/FastFood/CartScreen';
import CheckoutScreen from '../screens/FastFood/CheckoutScreen';
import VerifyPinScreen from '../screens/FastFood/VerifyPinScreen';
import PaymentSuccessScreen from '../screens/FastFood/PaymentSuccessScreen';
import CinemaScreen from '../screens/Cinema/CinemaScreen';
import ExploreMovieScreen from '../screens/Cinema/ExploreMovieScreen';
import CinemaDetailScreen from '../screens/Cinema/CinemaDetailScreen';
import WatchFilmScreen from '../screens/Cinema/WatchFilmScreen';
import MoreLikeThisScreen from '../screens/Cinema/MoreLikeThisScreen';
import ChatInboxScreen from '../screens/Chatting/ChatInboxScreen';
import ChatRoomScreen from '../screens/Chatting/ChatRoomScreen';
import ChatMediaGalleryScreen from '../screens/Chatting/ChatMediaGalleryScreen';
import ChatGroupInfoScreen from '../screens/Chatting/ChatGroupInfoScreen';
import ChatProfileScreen from '../screens/Chatting/ChatProfileScreen';
import DialerScreen from '../screens/Dialer/DialerScreen';
import CallHistoryScreen from '../screens/Dialer/CallHistoryScreen';
import IncomingCallScreen from '../screens/Dialer/IncomingCallScreen';
import ActiveCallScreen from '../screens/Dialer/ActiveCallScreen';
import VideoCallScreen from '../screens/Dialer/VideoCallScreen';
import FlightSearchScreen from '../screens/Flight/FlightSearchScreen';
import FlightResultsScreen from '../screens/Flight/FlightResultsScreen';
import SeatMapScreen from '../screens/Flight/SeatMapScreen';
import FlightCheckoutScreen from '../screens/Flight/FlightCheckoutScreen';
import BoardingPassScreen from '../screens/Flight/BoardingPassScreen';
import RestaurantScreen1 from '../screens/Restaurant/RestaurantScreen1';
import RestaurantScreen2 from '../screens/Restaurant/RestaurantScreen2';
import RestaurantScreen3 from '../screens/Restaurant/RestaurantScreen3';
import RestaurantScreen4 from '../screens/Restaurant/RestaurantScreen4';
import RestaurantScreen5 from '../screens/Restaurant/RestaurantScreen5';
import RestaurantScreen6 from '../screens/Restaurant/RestaurantScreen6';

import { Colors } from '../theme/colors';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  CreateAccount: undefined;
  MainTabs: undefined;
  FastFood: undefined;
  FoodSearch: undefined;
  RestaurantDetail: { id?: string; name?: string };
  FoodDetail: { name?: string; restaurant?: string; rating?: string; price?: string; image?: string };
  Cart: undefined;
  Checkout: undefined;
  VerifyPin: undefined;
  PaymentSuccess: undefined;
  Cinema: undefined;
  ExploreMovie: undefined;
  CinemaDetail: undefined;
  WatchFilm: undefined;
  MoreLikeThis: undefined;
  ChatInbox: undefined;
  ChatRoom: undefined;
  ChatMediaGallery: undefined;
  ChatGroupInfo: undefined;
  ChatProfile: undefined;
  Dialer: undefined;
  CallHistory: undefined;
  IncomingCall: undefined;
  ActiveCall: undefined;
  VideoCall: undefined;
  FlightSearch: undefined;
  FlightResults: undefined;
  SeatMap: undefined;
  FlightCheckout: undefined;
  BoardingPass: undefined;
  RestaurantScreen1: undefined;
  RestaurantScreen2: undefined;
  RestaurantScreen3: undefined;
  RestaurantScreen4: undefined;
  RestaurantScreen5: undefined;
  RestaurantScreen6: undefined;
  EditProfile: undefined;
  AllUtilities: undefined;
};

export type TabParamList = {
  HomeTab: undefined;
  Portfolio: undefined;
  More: undefined;
  Market: undefined;
  ProfileTab: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

const PlaceholderScreen = () => <View style={{ flex: 1, backgroundColor: Colors.white }} />;

const TabNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        if (route.name === 'HomeTab') return <Home size={size} color={color} />;
        if (route.name === 'Portfolio') return <PieChart size={size} color={color} />;
        if (route.name === 'More') return <Grid size={size} color={color} />;
        if (route.name === 'Market') return <BarChart3 size={size} color={color} />;
        if (route.name === 'ProfileTab') return <User size={size} color={color} />;
      },
      tabBarActiveTintColor: '#2D62DF',
      tabBarInactiveTintColor: '#999',
      tabBarStyle: {
        height: 70,
        paddingBottom: 12,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0'
      },
      tabBarLabelStyle: { fontSize: 10, fontWeight: '500' },
    })}
  >
    <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Home' }} />
    <Tab.Screen name="Portfolio" component={PlaceholderScreen} />
    <Tab.Screen name="More" component={PlaceholderScreen} />
    <Tab.Screen name="Market" component={PlaceholderScreen} />
    <Tab.Screen name="ProfileTab" component={ProfileScreen} options={{ title: 'Profile' }} />
  </Tab.Navigator>
);

const RootNavigator = () => (
  <NavigationContainer>
    <Stack.Navigator initialRouteName="Splash" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="CreateAccount" component={CreateAccountScreen} />
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="FastFood" component={FastFoodScreen} />
      <Stack.Screen name="FoodSearch" component={FoodSearchScreen} />
      <Stack.Screen name="RestaurantDetail" component={RestaurantDetailScreen} />
      <Stack.Screen name="FoodDetail" component={FoodDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} />
      <Stack.Screen name="VerifyPin" component={VerifyPinScreen} />
      <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
      <Stack.Screen name="Cinema" component={CinemaScreen} />
      <Stack.Screen name="ExploreMovie" component={ExploreMovieScreen} />
      <Stack.Screen name="CinemaDetail" component={CinemaDetailScreen} />
      <Stack.Screen name="WatchFilm" component={WatchFilmScreen} />
      <Stack.Screen name="MoreLikeThis" component={MoreLikeThisScreen} />
      <Stack.Screen name="ChatInbox" component={ChatInboxScreen} />
      <Stack.Screen name="ChatRoom" component={ChatRoomScreen} />
      <Stack.Screen name="ChatMediaGallery" component={ChatMediaGalleryScreen} />
      <Stack.Screen name="ChatGroupInfo" component={ChatGroupInfoScreen} />
      <Stack.Screen name="ChatProfile" component={ChatProfileScreen} />
      <Stack.Screen name="Dialer" component={DialerScreen} />
      <Stack.Screen name="CallHistory" component={CallHistoryScreen} />
      <Stack.Screen name="IncomingCall" component={IncomingCallScreen} />
      <Stack.Screen name="ActiveCall" component={ActiveCallScreen} />
      <Stack.Screen name="VideoCall" component={VideoCallScreen} />
      <Stack.Screen name="FlightSearch" component={FlightSearchScreen} />
      <Stack.Screen name="FlightResults" component={FlightResultsScreen} />
      <Stack.Screen name="SeatMap" component={SeatMapScreen} />
      <Stack.Screen name="FlightCheckout" component={FlightCheckoutScreen} />
      <Stack.Screen name="BoardingPass" component={BoardingPassScreen} />
      <Stack.Screen name="RestaurantScreen1" component={RestaurantScreen1} />
      <Stack.Screen name="RestaurantScreen2" component={RestaurantScreen2} />
      <Stack.Screen name="RestaurantScreen3" component={RestaurantScreen3} />
      <Stack.Screen name="RestaurantScreen4" component={RestaurantScreen4} />
      <Stack.Screen name="RestaurantScreen5" component={RestaurantScreen5} />
      <Stack.Screen name="RestaurantScreen6" component={RestaurantScreen6} />
      <Stack.Screen name="ProfileDetail" component={ProfileDetailScreen} />
      <Stack.Screen name="EditProfile" component={EditProfileScreen} />
      <Stack.Screen name="AllUtilities" component={AllUtilitiesScreen} />
      <Stack.Screen name="SmartWallet" component={SmartWalletScreen} />
      <Stack.Screen name="SendMoney" component={SendMoneyScreen} />
      <Stack.Screen name="SendMoneyAmount" component={SendMoneyAmountScreen} />
      <Stack.Screen name="SendMoneySuccess" component={SendMoneySuccessScreen} />
      <Stack.Screen name="SmartWalletHistory" component={SmartWalletHistoryScreen} />
      <Stack.Screen name="TransactionDetail" component={TransactionDetailScreen} />
      <Stack.Screen name="SmartWalletStatistics" component={SmartWalletStatisticsScreen} />
    </Stack.Navigator>






  </NavigationContainer>
);

export default RootNavigator;
