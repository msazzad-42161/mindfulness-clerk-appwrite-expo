import { ClerkProvider, useAuth } from '@clerk/clerk-expo'
import { tokenCache } from '@clerk/clerk-expo/token-cache'
import { Slot,Stack } from 'expo-router'
function RootLayoutWithAuthProvider() {
  const { isLoaded, isSignedIn } = useAuth()
  if(isLoaded === false) {
    return null
  }
  return (
    <Stack screenOptions={{headerShown: false}}>
      <Stack.Protected guard={!!isSignedIn}>
        <Stack.Screen name="(home)" />
        </Stack.Protected>
      <Stack.Protected guard={!isSignedIn}>
        <Stack.Screen name="(auth)" />
        </Stack.Protected>
      </Stack>
  )
}
export default function RootLayout() {
  return (
    <ClerkProvider tokenCache={tokenCache}>
      <RootLayoutWithAuthProvider />
    </ClerkProvider>
  )
}