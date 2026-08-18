// src/components/auth/GoogleButton.tsx
import { type CredentialResponse, GoogleLogin } from '@react-oauth/google';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/useToast';

interface GoogleButtonProps {
  onSuccess?: () => void;
  onError?: () => void;
  text?: 'signin_with' | 'signup_with';
  theme?: 'outline' | 'filled_blue' | 'filled_black';
  size?: 'large' | 'medium' | 'small';
  width?: string;
}

export function GoogleButton({
  onSuccess,
  onError,
  text = 'signin_with',
  theme = 'outline',
  size = 'large',
  width = 'w-full',
}: GoogleButtonProps) {
  const { googleLogin } = useAuthStore();
  const { showSuccess, showError } = useToast();

  const handleSuccess = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) {
      showError('Google Login Failed', 'No credential received');
      onError?.();
      return;
    }

    try {
      await googleLogin(credentialResponse.credential);
      showSuccess('Welcome! 👋', 'Successfully signed in with Google.');
      onSuccess?.();
    } catch (error: any) {
      const message =
        error.response?.data?.message ||
        'Google login failed. Please try again.';
      showError('Google Login Failed', message);
      onError?.();
    }
  };

  const handleError = () => {
    showError('Google Login Failed', 'Please try again or use email.');
    onError?.();
  };

  return (
    <div className={width}>
      <GoogleLogin
        onSuccess={handleSuccess}
        onError={handleError}
        theme={theme}
        size={size}
        text={text}
        shape="circle"
        logo_alignment="left"
        width={width === 'w-full' ? 400 : 200}
      />
    </div>
  );
}
