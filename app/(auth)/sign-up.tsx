import SignUp from "@/components/clerk/SignUp";

export default function SignUpScreen() {
  return (
    <SignUp
      scheme="mindfulnessclerkappwriteexpo://" 
      signInUrl="/(auth)/sign-in"
      homeUrl="/(home)"
    />
  );
}