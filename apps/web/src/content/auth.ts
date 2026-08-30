export const login = {
  logo: "SellWise",
  heading: "Welcome back",
  subheading: "Log in to manage your store or continue browsing.",
  emailLabel: "Email",
  passwordLabel: "Password",
  forgotPassword: "Forgot password?",
  submitCta: "Log In",
  orDivider: "or continue with email",
  oauth: [
  { label: "Continue with Google", provider: "google" },
  { label: "Continue with Facebook", provider: "facebook" },
],
  switchPrompt: "Don't have an account?",
  switchCta: "Sign up",
  visualHeading: "Pick up right where you left off",
  visualSubheading:
    "Your store, your listings, your conversations — all in one place.",
} as const;

export const signup = {
  logo: "SellWise",
  heading: "Create your account",
  subheading: "Start browsing, or open your own store in minutes.",
  fullNameLabel: "Full Name",
  emailLabel: "Email",
  passwordLabel: "Password",
  confirmPasswordLabel: "Confirm Password",
  passwordHint: "Must be at least 8 characters long.",
  submitCta: "Create Account",
  orDivider: "or continue with email",
  oauth: [
  { label: "Continue with Google", provider: "google" },
  { label: "Continue with Facebook", provider: "facebook" },
],
  switchPrompt: "Already have an account?",
  switchCta: "Log in",
  termsPrefix: "By signing up, you agree to our",
  termsLink: "Terms of Service",
  termsAnd: "and",
  privacyLink: "Privacy Policy",
  visualHeading: "Open your store in minutes",
  visualSubheading:
    "Join sellers building their business on SellWise — no setup fees, no code required.",
} as const;