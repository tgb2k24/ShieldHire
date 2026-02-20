import { GoogleSignin } from '@react-native-google-signin/google-signin';
import auth from '@react-native-firebase/auth';

// Initialize Google Sign-In with Web Client ID
export const initGoogleSignIn = () => {
    GoogleSignin.configure({
        webClientId: '475575826072-boqj4svjnan55e3ba887qd0nsmj3ivtu.apps.googleusercontent.com',
        scopes: ['email', 'profile'],
    });
};
// Function to handle Google Sign-In
export const signInWithGoogle = async () => {
    try {
        // Check if device supports Google Play Services
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

        // Initiate the Google Sign-In flow
        const result: any = await GoogleSignin.signIn();

        console.log('Google Sign-In Result:', JSON.stringify(result, null, 2));

        const idToken = result.idToken || result.data?.idToken;

        if (!idToken) {
            throw new Error('No ID token found in Google Sign-In response');
        }

        // Create a Firebase credential with the ID token
        const googleCredential = auth.GoogleAuthProvider.credential(idToken);

        // Sign-in to Firebase with the credential
        const userCredential = await auth().signInWithCredential(googleCredential);

        return userCredential.user;
    } catch (error) {
        console.error('Google Sign-In Error:', error);
        throw error;
    }
};

// Function to handle Sign-Out
export const signOut = async () => {
    try {
        await GoogleSignin.signOut();
        await auth().signOut();
    } catch (error) {
        console.error('Sign Out Error:', error);
    }
};
