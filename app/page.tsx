export const metadata = {
  title: "Captcha Verification - Jubii",
}

export default function CaptchaPage() {
  return <CaptchaClientPage />
}

// Re-exporting ClientComponent from its own file
import CaptchaClientPage from "./(captcha)/page"
