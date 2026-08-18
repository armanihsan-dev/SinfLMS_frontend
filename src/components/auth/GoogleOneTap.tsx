// src/components/auth/GoogleOneTap.tsx
import { useGoogleOneTapLogin } from '@react-oauth/google';
import { useAuthStore } from '@/stores/authStore';
import { useToast } from '@/hooks/useToast';

interface GoogleOneTapProps {
  onSuccess?: () => void;
  onError?: () => void;
}

export function GoogleOneTap({ onSuccess, onError }: GoogleOneTapProps) {
  const { googleLogin } = useAuthStore();
  const { showSuccess, showError } = useToast();

  useGoogleOneTapLogin({
    onSuccess: async (credentialResponse) => {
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
    },
    onError: () => {
      showError('Google One Tap Failed', 'Please try again or use email.');
      onError?.();
    },
    cancel_on_tap_outside: false,
    auto_select: true,
    context: 'signin',
    use_fedcm_for_prompt: true,
    itp_support: true,
  });

  return null;
}
