import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex justify-center items-center min-h-full">
      <SignUp
  appearance={{
    variables: {
      colorBackground: "#ffffff",
      colorForeground: "#111827",
      colorInput: "#ffffff",
      colorInputForeground: "#111827",
      colorPrimary: "#3b3170",
      colorMutedForeground: "#1c1a25",
    },
    elements: {
      socialButtonsBlockButtonText: {
        color: "#1c1a25",
      },
    },
  }}
/>
    </div>
  );
}
