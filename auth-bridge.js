import { FirebaseAuthentication } from '@capacitor-firebase/authentication';

// Native Google sign-in bridge for the Android Capacitor app.
// The returned ID token is passed to the existing Firebase JS Auth instance.
window.GumaniNativeAuth = {
  signInWithGoogle: () =>
    FirebaseAuthentication.signInWithGoogle({ skipNativeAuth: true })
};
