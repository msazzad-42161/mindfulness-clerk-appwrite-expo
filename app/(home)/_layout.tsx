import { Stack } from 'expo-router/stack'

export default function ProtectedLayout() {
  return <Stack screenOptions={{
    headerShown: false
  }} />
}