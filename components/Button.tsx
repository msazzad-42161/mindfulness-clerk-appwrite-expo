import { Pressable, PressableProps, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Button = ({children,...props}:PressableProps) => {
  return (
    <Pressable>
      {typeof children === "string" ? <Text>{children}</Text> : children}
    </Pressable>
  )
}

export default Button

const styles = StyleSheet.create({})