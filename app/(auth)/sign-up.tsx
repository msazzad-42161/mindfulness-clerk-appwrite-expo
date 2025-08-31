import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import SignUp from '@/components/clerk/SignUp'

const SignUpScreen = () => {
  return <SignUp
  scheme='mindfulnessclerkappwriteexpo'
  signInUrl="/"
  homeUrl='(home)'
  />
}

export default SignUpScreen

const styles = StyleSheet.create({})