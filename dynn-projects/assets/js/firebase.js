/* ==========================================================
   DYNN PROJECTS
   firebase.js
   Firestore Service Layer
========================================================== */

import {

    db

} from "../../firebase/firebaseConfig.js";

import {

    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    getDoc,
    query,
    orderBy,
    where,
    limit,
    serverTimestamp,
    onSnapshot

} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

class FirebaseService {

    constructor(){

        this.collectionName="leads";

    }

    /* ==========================================
       CREATE
    ========================================== */

    async createLead(data){

        try{

            const reference=

                await addDoc(

                    collection(db,this.collectionName),

                    {

                        ...data,

                        status:"New",

                        createdAt:serverTimestamp(),

                        updatedAt:serverTimestamp()

                    }

                );

            return{

                success:true,

                id:reference.id

            };

        }

        catch(error){

            console.error(error);

            return{

                success:false,

                error:error.message

            };

        }

    }

    /* ==========================================
       READ ONE
    ========================================== */

    async getLead(id){

        try{

            const snapshot=

                await getDoc(

                    doc(

                        db,

                        this.collectionName,

                        id

                    )

                );

            if(!snapshot.exists()){

                return null;

            }

            return{

                id:snapshot.id,

                ...snapshot.data()

            };

        }

        catch(error){

            console.error(error);

            return null;

        }

    }

    /* ==========================================
       READ ALL
    ========================================== */

    async getAllLeads(){

        try{

            const q=query(

                collection(

                    db,

                    this.collectionName

                ),

                orderBy(

                    "createdAt",

                    "desc"

                )

            );

            const snapshot=

                await getDocs(q);

            return snapshot.docs.map(doc=>({

                id:doc.id,

                ...doc.data()

            }));

        }

        catch(error){

            console.error(error);

            return[];

        }

    }

}

export const firebaseService=

    new FirebaseService();

console.log("🔥 Firebase Service Ready");
