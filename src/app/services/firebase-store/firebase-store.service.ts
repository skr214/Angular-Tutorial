import { Injectable } from '@angular/core';
import { addDoc, collection, DocumentData, Firestore, getDocs, query, where } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root'
})
export class FirebaseStoreService {

  constructor(private firestore: Firestore) { }

  addData(data: any) {
    const ref = collection(this.firestore, 'users-list');
    return addDoc(ref, data);
  }

  getData() {
    const ref = collection(this.firestore, 'users-list');
    return getDocs(ref);
  }

  async getUserByEmail(email: string): Promise<DocumentData | null> {
    const usersRef = collection(this.firestore, "users-list");
    const q = query(usersRef, where("email", "==", email));

    try {
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        console.log("No matching documents found for email:", email);
        return null;
      }

      // Assuming email is unique, return the first document's data
      const userData = querySnapshot.docs[0].data();
      return userData;
    } catch (error) {
      console.error("Error getting user by email:", error);
      // You might want to throw the error or handle it more gracefully in a production app
      return null;
    }
  }
}
