/* ==========================================================
   DYNN PROJECTS
   registration.js
   Part 1
   Firebase Registration Manager
========================================================== */

class RegistrationManager {

    constructor() {

        this.isSubmitting = false;

        this.submitButton =
            document.getElementById(
                "submitRegistration"
            );

        this.initialize();

    }

    /* ==========================================
       INITIALIZE
    ========================================== */

    initialize() {

        /*
            Expose globally so modal.js
            can call:

            window.saveLead(data)
        */

        window.saveLead =
            this.saveLead.bind(this);

    }

    /* ==========================================
       SAVE LEAD
    ========================================== */

    async saveLead(data) {

        if (this.isSubmitting) {

            return;

        }

        this.isSubmitting = true;

        this.showLoading();

        try {

            await this.validateLead(data);

            const lead =

                this.prepareLead(data);

            await this.storeLead(lead);

            this.hideLoading();

            return true;

        }

        catch(error){

            console.error(

                "Registration Error:",

                error

            );

            this.hideLoading();

            throw error;

        }

        finally{

            this.isSubmitting = false;

        }

    }

    /* ==========================================
       VALIDATION
    ========================================== */

    async validateLead(data){

        if(!data.name){

            throw new Error("Name required.");

        }

        if(!data.phone){

            throw new Error("Phone required.");

        }

        if(!data.email){

            throw new Error("Email required.");

        }

        if(

            data.services.length===0

        ){

            throw new Error(

                "Select at least one service."

            );

        }

        return true;

    }

    /* ==========================================
       PREPARE OBJECT
    ========================================== */

    prepareLead(data){

        return{

            ...data,

            leadId:

                this.generateLeadID(),

            status:"New",

            discountApplied:

                data.promoCode==="DYNN5",

            callbackScheduled:false,

            callbackDate:null,

            callbackTime:null,

            adminNotes:"",

            createdAt:

                new Date(),

            updatedAt:

                new Date()

        };

    }

    /* ==========================================
       LEAD ID
    ========================================== */

    generateLeadID(){

        const random=

            Math.floor(

                Math.random()*9000

            )+1000;

        return `DYNN-${Date.now()}-${random}`;

    }

    /* ==========================================
       LOADING
    ========================================== */

    showLoading(){

        if(!this.submitButton) return;

        this.submitButton.disabled=true;

        this.submitButton.innerHTML=`

            <i class="fa-solid fa-spinner fa-spin"></i>

            Saving...

        `;

    }

    hideLoading(){

        if(!this.submitButton) return;

        this.submitButton.disabled=false;

        this.submitButton.innerHTML=`

            <i class="fa-solid fa-paper-plane"></i>

            Submit Registration

        `;

    }

    /* ==========================================
       FIRESTORE PLACEHOLDER
    ========================================== */

    async storeLead(lead){

        /*
        Implemented in Part 2
        */

        console.log(lead);

    }

}

/* ==========================================
   INITIALIZE
========================================== */

document.addEventListener(

    "DOMContentLoaded",

    ()=>{

        window.registrationManager=

            new RegistrationManager();

    }

);

console.log(

    "✅ registration.js Part 1 Loaded"

);
/* ==========================================================
   DYNN PROJECTS
   registration.js
   Part 2
   Firebase Firestore Integration
========================================================== */

/* ==========================================
   IMPORT FIREBASE
========================================== */

import {

    db

} from "../../firebase/firebaseConfig.js";

import {

    collection,

    addDoc,

    serverTimestamp,

    query,

    where,

    getDocs

} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

/* ==========================================
   STORE LEAD
========================================== */

RegistrationManager.prototype.storeLead = async function (lead) {

    try {

        /* Duplicate Check */

        const leadQuery = query(

            collection(db, "leads"),

            where("phone", "==", lead.phone),

            where("status", "==", "New")

        );

        const existingLead = await getDocs(leadQuery);

        if (!existingLead.empty) {

            throw new Error(

                "A registration with this phone number already exists."

            );

        }

        /* Save to Firestore */

        const documentReference = await addDoc(

            collection(db, "leads"),

            {

                ...lead,

                createdAt: serverTimestamp(),

                updatedAt: serverTimestamp()

            }

        );

        console.log(

            "Lead Saved:",

            documentReference.id

        );

        lead.firestoreId = documentReference.id;

        /* Trigger Notification */

        await this.notifyAdmin(lead);

        return documentReference.id;

    }

    catch (error) {

        console.error(

            "Firestore Error:",

            error

        );

        throw error;

    }

};

/* ==========================================
   ADMIN NOTIFICATION
========================================== */

RegistrationManager.prototype.notifyAdmin = async function (lead) {

    /*
       Cloud Function
       Implemented later
    */

    try {

        const response = await fetch(

            "/api/newLead",

            {

                method: "POST",

                headers: {

                    "Content-Type":

                        "application/json"

                },

                body: JSON.stringify({

                    lead

                })

            }

        );

        if (!response.ok) {

            console.warn(

                "Notification endpoint unavailable."

            );

        }

    }

    catch (error) {

        console.warn(

            "Admin notification skipped."

        );

    }

};

/* ==========================================
   FETCH LEADS
========================================== */

RegistrationManager.prototype.fetchLeads =

async function () {

    const snapshot = await getDocs(

        collection(db, "leads")

    );

    return snapshot.docs.map(doc => ({

        id: doc.id,

        ...doc.data()

    }));

};

/* ==========================================
   UPDATE STATUS
========================================== */

RegistrationManager.prototype.updateLeadStatus =

async function (

    documentId,

    status

) {

    const {

        doc,

        updateDoc

    } = await import(

        "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"

    );

    await updateDoc(

        doc(db, "leads", documentId),

        {

            status,

            updatedAt:

                serverTimestamp()

        }

    );

};

/* ==========================================
   DELETE LEAD
========================================== */

RegistrationManager.prototype.deleteLead =

async function (

    documentId

) {

    const {

        doc,

        deleteDoc

    } = await import(

        "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js"

    );

    await deleteDoc(

        doc(db, "leads", documentId)

    );

};

console.log(

    "✅ registration.js Part 2 Loaded"

);