declare module '@react-navigation/native' {
  import { ComponentType, ReactNode } from 'react';
  import { ViewStyle, StyleProp } from 'react-native';

  export interface Route<T = string> {
    name: T;
    key: string;
    params?: Record<string, unknown>;
  }

  export interface NavigationState<T = string> {
    index: number;
    routes: Route<T>[];
  }

  export interface TabPressEvent {
    type: 'tabPress';
    target: string;
    canPreventDefault: boolean;
  }

  export interface NavigationContainerProps {
    children: ReactNode;
  }

  export interface NavigationObject {
    navigate: (name: string, params?: Record<string, unknown>) => void;
    emit: (event: { type: string; target: string; canPreventDefault?: boolean }) => { defaultPrevented: boolean };
  }

  export const NavigationContainer: ComponentType<NavigationContainerProps>;
}

declare module '@react-navigation/bottom-tabs' {
  import { ComponentType, ReactNode } from 'react';
  import { ViewStyle, StyleProp } from 'react-native';
  import { Route, NavigationState, NavigationObject } from '@react-navigation/native';

  export interface BottomTabBarProps {
    state: NavigationState;
    navigation: NavigationObject;
  }

  export interface BottomTabScreenOptions {
    name: string;
    component: ComponentType<unknown>;
    options?: Record<string, unknown>;
  }

  export interface BottomTabNavigatorType {
    Navigator: ComponentType<{ children: ReactNode; screenOptions?: Record<string, unknown> }>;
    Screen: ComponentType<BottomTabScreenOptions>;
  }

  export function createBottomTabNavigator<T>(): BottomTabNavigatorType;
}
