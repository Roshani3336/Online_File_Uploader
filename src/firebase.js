import firebase from "firebase/app"
import "firebase/auth"
import "firebase/firestore"
import "firebase/storage"

const app = firebase.initializeApp({
  apiKey: "AIzaSyC0K0cPYoNurGU_87665NcQb2LASl9XChU",
  authDomain: "demodrive-3eff0.firebaseapp.com",
  databaseURL: "https://demodrive-3eff0-default-rtdb.firebaseio.com",
  projectId: "demodrive-3eff0",
  storageBucket: "demodrive-3eff0.appspot.com",
  messagingSenderId: "776107583983",
  appId: "1:776107583983:web:fd7fb8fd49c4cdc249ee1a"
})

const firestore = app.firestore()
export const database = {
  folders: firestore.collection("folders"),
  files: firestore.collection("files"),
  formatDoc: doc => {
    return { id: doc.id, ...doc.data() }
  },
  getCurrentTimestamp: firebase.firestore.FieldValue.serverTimestamp,
}
export const storage = app.storage()
export const auth = app.auth()
export default app