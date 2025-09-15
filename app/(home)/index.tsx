import { useUser } from '@clerk/clerk-expo'
import { Pressable, ScrollView, Text, View } from 'react-native'
import { SignOutButton } from '@/components/clerk/SignOutButton'
import SessionScreen from '@/components/screens/SessionScreen'
import { sessions } from '@/utils/sessions'
import { useRouter } from 'expo-router'

export default function Page() {
  const router = useRouter()
  const { user } = useUser()

  return (
    <ScrollView contentInsetAdjustmentBehavior='automatic' style={{padding:20, marginTop:50}}>
        {sessions.map((session) => (
            <Pressable onPress={()=>router.navigate(
              {
                pathname: '/session',
                params:{sessionId:session.id}
              }
            )} key={session.id} >
              <Text style={{fontSize:20, fontWeight:'bold', marginBottom:10}}>{session.title}</Text>
              </Pressable>
        ))}
        <SignOutButton />
    </ScrollView>
  )
}