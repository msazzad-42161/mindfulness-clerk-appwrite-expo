import SignIn from "@/components/clerk/SignIn";

export default function SignInScreen() {
  return (
    <SignIn
      scheme="mindfulnessclerkappwriteexpo://" 
      signUpUrl="/(auth)/sign-up"
      homeUrl="/(home)"
    />
  );
}