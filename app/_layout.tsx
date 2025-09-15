import { ClerkProvider } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { Slot, Stack, useRouter, useSegments } from 'expo-router'
import { useEffect } from 'react'
import { useAuth } from '@clerk/clerk-expo'
import { View, ActivityIndicator } from 'react-native'
import { ElevenLabsProvider } from "@elevenlabs/react-native"

function AuthGuard() {
  const {isSignedIn,isLoaded} = useAuth()
  if(!isLoaded){
    return(
      <View style={{flex:1, backgroundColor:"white", alignItems:'center',justifyContent:'center'}}>
        <ActivityIndicator color={"navy"} size={'large'}/>
      </View>
    )
  }
return (
  <ElevenLabsProvider>
  <Stack>
    <Stack.Protected guard={isSignedIn===true}>
    <Stack.Screen name='(home)' options={{headerShown:false}}/>
    </Stack.Protected>
    <Stack.Protected guard={isSignedIn===false}>
    <Stack.Screen name='(auth)' options={{headerShown:false}}/>
    </Stack.Protected>
  </Stack>
  </ElevenLabsProvider>
)
}

export default function RootLayout() {
  return (
    <ClerkProvider 
    tokenCache={tokenCache}
    publishableKey={process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY}
    >
      <AuthGuard />
    </ClerkProvider>
  )
}