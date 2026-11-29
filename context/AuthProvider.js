import { onAuthStateChanged } from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { auth } from '../config/firebaseConfig';

const AuthContext = createContext(null);

export function AuthProvider ({children}) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        //For the app to know if the user is signed in or not
        const unsubscribe = onAuthStateChanged(auth, (u) => {
            setUser(u);
            setLoading(false);
            console.log(user ? user.uid : 'not signed in');
        });
        return unsubscribe;
    }, []);

    return <AuthContext value ={{user, loading}} >{children}</AuthContext>
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (ctx === null) throw Error('useAuth must be used inside AuthProvider');
    return ctx;
}