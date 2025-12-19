import { db } from '@/lib/firebase';
import { collection, getDocs, doc, getDoc, updateDoc, addDoc } from 'firebase/firestore';

// --- Types ---
export interface Regulation {
    id: string;
    name: string;
    status: string;
    risk: string;
    lastCheck: string;
}

export interface TeamMember {
    id: string;
    name: string;
    role: string;
    status: 'online' | 'offline' | 'away';
}

// --- Compliance Services ---

/**
 * Fetches all regulations from Firestore "regulations" collection
 */
export const fetchRegulations = async (): Promise<Regulation[]> => {
    try {
        // UNCOMMENT when you have data in Firebase:
        // const snapshot = await getDocs(collection(db, 'regulations'));
        // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Regulation));

        // MOCK DATA (Remove this when database is ready)
        return [
            { id: '1', name: 'GDPR Article 32', status: 'Compliant', risk: 'Low', lastCheck: '10 mins ago' },
            { id: '2', name: 'CCPA Section 1798.100', status: 'Review Needed', risk: 'Medium', lastCheck: '25 mins ago' },
            { id: '3', name: 'HIPAA § 164.312', status: 'Compliant', risk: 'Low', lastCheck: '1 hour ago' },
        ];
    } catch (error) {
        console.error("Error fetching regulations:", error);
        return [];
    }
};

/**
 * Updates the status of a regulation
 */
export const updateRegulationStatus = async (id: string, newStatus: string) => {
    try {
        const regRef = doc(db, 'regulations', id);
        await updateDoc(regRef, { status: newStatus });
        return true;
    } catch (error) {
        console.error("Error updating regulation:", error);
        return false;
    }
};

// --- Collaboration Services ---

/**
 * Fetches team members from Firestore
 */
export const fetchTeamMembers = async (): Promise<TeamMember[]> => {
    try {
        // const snapshot = await getDocs(collection(db, 'users'));
        // return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as TeamMember));

        // MOCK DATA
        return [
            { id: '1', name: 'Sarah Johnson', role: 'Compliance Manager', status: 'online' },
            { id: '2', name: 'Mike Chen', role: 'Risk Analyst', status: 'online' },
        ];
    } catch (error) {
        console.error("Error fetching team:", error);
        return [];
    }
};
