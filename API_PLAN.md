# CastUpAi API Integration Plan

Since your app is a **Static Build** (HTML/CSS/JS) deployed via FileZilla, your frontend needs to fetch data from an external source.

**Recommended Approach:** Use **Firebase Firestore** (Database) + **Firebase Auth** (Authentication). It works perfectly with static sites.

---

## 📍 1. Where to Use APIs?

Here is the map of every page and the data it needs.

### 🏠 **Dashboard (Home) `/`**
| Data Component | API / Collection | Operation |
|:---|:---|:---|
| **Stats Cards** (Compliance Score, Risks) | `dashboard_stats` | `GET` (Fetch latest metrics) |
| **Recent Activity** | `activities` | `GET` (Limit: 5, Sort: desc) |
| **Compliance Chart** | `compliance_history` | `GET` (Chart data points) |

### 🤖 **AI Compliance `/ai-compliance`**
| Data Component | API / Collection | Operation |
|:---|:---|:---|
| **Regulations List** | `regulations` | `GET` (Fetch all rules) |
| **Regulation Details** | `regulations/{id}` | `GET` (Specific details) |
| **Update Status** | `regulations/{id}` | `PATCH` (Change status) |
| **Generate Report** | *(Cloud Function)* | `POST` (Trigger generation) |

### 🛡️ **Risk Assessment `/risk-assessment`**
| Data Component | API / Collection | Operation |
|:---|:---|:---|
| **Risk Matrix Data** | `risks` | `GET` (All risks) |
| **Add New Risk** | `risks` | `POST` (Create new entry) |
| **Update Risk Level** | `risks/{id}` | `PATCH` (Edit risk) |

### 👥 **Collaboration `/collaboration`**
| Data Component | API / Collection | Operation |
|:---|:---|:---|
| **Team Members** | `users` | `GET` (Filter by organization) |
| **Project List** | `projects` | `GET` |
| **Send Invite** | *(Cloud Function/Email API)* | `POST` (Send email) |

### 👤 **Profile `/profile`**
| Data Component | API / Collection | Operation |
|:---|:---|:---|
| **User Info** | `users/{uid}` | `GET` & `PUT` (Update profile) |
| **Certifications** | `users/{uid}/certs` | `GET` & `POST` |

---

## 🛠️ 2. How to Add the API (Example)

### Step 1: Create a Service Layer
Instead of calling Firebase directly in every component, create a `src/services` folder.

**Example File: `src/services/complianceService.ts`**
```typescript
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

export interface Regulation {
  id: string;
  name: string;
  status: 'Compliant' | 'Review Needed' | 'Non-Compliant';
  risk: string;
}

export const getRegulations = async (): Promise<Regulation[]> => {
  const querySnapshot = await getDocs(collection(db, "regulations"));
  return querySnapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  } as Regulation));
};
```

### Step 2: Connect it to the Page
In your `page.tsx`, replace the hardcoded array with the API call.

```tsx
import { useEffect, useState } from 'react';
import { getRegulations, Regulation } from '@/services/complianceService';

export default function AICompliancePage() {
  const [data, setData] = useState<Regulation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const regulations = await getRegulations();
        setData(regulations);
      } catch (error) {
        console.error("Failed to fetch", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    // Render your data mapping here
    data.map(item => <div key={item.id}>{item.name}</div>)
  );
}
```

---

## 🔄 3. How It Works (The Flow)

1.  **User Visits Page**: The browser loads your static HTML (from FileZilla server).
2.  **React Loads**: The JavaScript in `_next` folder starts running.
3.  **UseEffect Triggers**: The `useEffect` hook fires the API function.
4.  **Fetch Data**:
    *   The app requests data from **Firebase Firestore** (Google's Cloud).
    *   *OR* requests data from your external **REST API** (`https://api.yourbackend.com`).
5.  **Update UI**: React updates the state (`setData`) and the screen shows the real data instead of loading bars.

## 📝 4. API Response Formats (JSON)

If you build your own backend (Python/Node), your API should return JSON like this:

**GET /api/regulations**
```json
[
  {
    "id": 1,
    "name": "GDPR Article 32",
    "status": "Compliant",
    "risk": "Low",
    "lastCheck": "2024-12-09T10:00:00Z"
  },
  {
    "id": 2,
    "name": "CCPA Section 1798.100",
    "status": "Review Needed",
    "risk": "Medium",
    "lastCheck": "2024-12-09T09:30:00Z"
  }
]
```
