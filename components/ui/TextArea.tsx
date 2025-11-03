import React, { useEffect, useRef, useState } from 'react';
import {
   Animated,
   Text,
   TextInput,
   View,
   type BlurEvent,
   type KeyboardTypeOptions,
   type StyleProp,
   type ViewStyle
} from 'react-native';

interface Props {
   value: string;
   onChangeText: (text: string) => void;
   label: string;
   onBlur?: (e: BlurEvent) => void;
   error?: string;
   helperText?: string;
   maxLength?: number;
   disabled?: boolean;
   textAreaHeight?: number;
   containerStyle?: StyleProp<ViewStyle>;
   keyboardType?: KeyboardTypeOptions;
}

export const TextArea = (props: Props) => {
   const {
      value,
      onChangeText,
      label,
      onBlur,
      error,
      helperText,
      maxLength,
      disabled,
      textAreaHeight = 120,
      containerStyle,
      keyboardType,
   } = props;

   const [isFocused, setIsFocused] = useState(false);
   const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

   useEffect(() => {
      Animated.timing(animatedIsFocused, {
         toValue: isFocused || value ? 1 : 0,
         duration: 200,
         useNativeDriver: false,
      }).start();
   }, [isFocused, value]);

   const handleFocus = () => setIsFocused(true);
   const handleBlur = (e: BlurEvent) => {
      setIsFocused(false);
      onBlur?.(e);
   };

   const borderColor = error ? '#EF4444' : isFocused ? '#3B82F6' : '#D1D5DB';
   
   const labelStyle = {
      position: 'absolute' as const,
      left: 16,
      backgroundColor: '#FFFFFF',
      paddingHorizontal: 4,
      zIndex: 1,
      top: animatedIsFocused.interpolate({
         inputRange: [0, 1], outputRange: [18, -10],
      }),
      fontSize: animatedIsFocused.interpolate({
         inputRange: [0, 1], outputRange: [16, 12],
      }),
      color: animatedIsFocused.interpolate({
         inputRange: [0, 1], outputRange: ['#6B7280', error ? '#EF4444' : isFocused ? '#3B82F6' : '#6B7280'],
      }),
   };

   const counterColor = maxLength && value.length > maxLength ? '#EF4444' : '#6B7280';

   return (
      <View style={containerStyle}>
         <View
            style={{
               height: textAreaHeight,
               borderWidth: 1,
               borderRadius: 8,
               borderColor: borderColor,
               backgroundColor: disabled ? '#F3F4F6' : '#FFFFFF',
            }}
         >
            <Animated.Text style={labelStyle}>{label}</Animated.Text>
            <TextInput
               value={value}
               onChangeText={onChangeText}
               onFocus={handleFocus}
               onBlur={handleBlur}
               multiline={true}
               maxLength={maxLength}
               editable={!disabled}
               keyboardType={keyboardType}
               textAlignVertical="top" 
               style={{
                  flex: 1,
                  paddingTop: 24,
                  paddingHorizontal: 16,
                  fontSize: 16,
                  color: disabled ? '#9CA3AF' : '#111827',
               }}
            />
         </View>
         <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 8, marginTop: 4 }}>
            <Text style={{ fontSize: 12, color: error ? '#EF4444' : '#6B7280' }}>
               {error ? error : helperText}
            </Text>
            {maxLength && (
               <Text style={{ fontSize: 12, color: counterColor }}>
                  {`${value.length} / ${maxLength}`}
               </Text>
            )}
         </View>
      </View>
   );
};