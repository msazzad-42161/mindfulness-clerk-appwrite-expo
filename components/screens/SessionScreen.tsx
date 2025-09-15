import { ScrollView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useConversation } from "@elevenlabs/react-native"
import { useUser } from '@clerk/clerk-expo'
import { useLocalSearchParams } from 'expo-router'
import { sessions } from '@/utils/sessions'
import Gradient from '../gradient'
import Button from '../Button'
const SessionScreen = () => {
    const {user} = useUser()
    const {sessionId} = useLocalSearchParams()
    const session = sessions.find(s => s.id === Number(sessionId)) ?? sessions[0];

    const conversation = useConversation({
  onConnect: () => console.log('Connected to conversation'),
  onDisconnect: () => console.log('Disconnected from conversation'),
  onMessage: (message) => console.log('Received message:', message),
  onError: (error) => console.error('Conversation error:', error),
  onModeChange: (mode) => console.log('Conversation mode changed:', mode),
  onStatusChange: (prop) => console.log('Conversation status changed:', prop.status),
  onCanSendFeedbackChange: (prop) =>
    console.log('Can send feedback changed:', prop.canSendFeedback),
  onUnhandledClientToolCall: (params) => console.log('Unhandled client tool call:', params),
});

const startConversation = async () => {
    try {
        await conversation.startSession({
            agentId:process.env.EXPO_PUBLIC_AGENT_ID,
            dynamicVariables:{
                user_name: user?.username ?? "Sazzad",
                session_title:session.title,
                session_description:session.description,
            }
        })
    } catch (error) {
        console.log(error);
    }
}
const endConversation = async () => {
    try {
        await conversation.endSession()
    } catch (error) {
        console.log(error);
    }
}
  return (
    <>
    <Gradient isSpeaking={conversation.status === "connected" || conversation.status === "connecting"} position='top'/>
        <View style={{ flex:1, padding:20, marginTop:50,alignItems:'center',justifyContent:"center",gap:16}}>
      <Text>Session Screen</Text>
      <Text style={{
        fontSize:32,
        fontWeight:'bold',
        textAlign:'center'
      }}>{session.title}</Text>
      <Text style={{
        fontSize:16,
        fontWeight:'500',
        opacity: 0.5
      }}>{session.description}</Text>
      <Button onPress={startConversation}>Start Conversation</Button>
      <Button onPress={endConversation}>End Conversation</Button>
    </View>
    </>
  )
}

export default SessionScreen

const styles = StyleSheet.create({})