import Image from "next/image";
import SignInFormClient from "@/features/auth/components/sign-in-form-client";

const SignInPage = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <Image
        src="/logo.svg"
        alt="App logo"
        width={200}
        height={200}
        priority
        className="mb-6 object-contain"
      />

      <SignInFormClient />
    </div>
  );
};

export default SignInPage;

