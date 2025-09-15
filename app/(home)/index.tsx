import { useUser } from '@clerk/clerk-expo'
import { Text, View } from 'react-native'
import { SignOutButton } from '@/components/clerk/SignOutButton'
import SessionScreen from '@/components/screens/SessionScreen'

export default function Page() {
  const { user } = useUser()

  return (
    <View style={{flex:1, alignItems:'center', justifyContent:'center'}}>
        <Text>Hello {user?.emailAddresses[0].emailAddress}</Text>
        <SignOutButton />
        <SessionScreen />
    </View>
  )
}