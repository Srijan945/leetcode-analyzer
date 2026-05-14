import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <SignIn
      appearance={{
        elements: {
          rootBox: "mx-auto",
          card: "glass border-white/10 shadow-2xl",
        },
      }}
    />
  );
}
