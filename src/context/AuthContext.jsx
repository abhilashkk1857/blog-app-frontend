import {createContext, useEffect, useState} from "react";
import {jwtDecode} from "jwt-decode";

const AuthContext = createContext();

const AuthProvider = ({children}) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            try {
                const decoded = jwtDecode(token);
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setUser({email : decoded.sub});
            }
            catch (err) {
                localStorage.removeItem("token");
                console.log(err)
            }
        }

        setLoading(false);
    }, []);



    const login = (token) => {
        localStorage.setItem("token", token);
        const decoded = jwtDecode(token);
        setUser({email : decoded.sub});
    };


    const logout = () => {
        localStorage.removeItem("token");
        setUser(null);
    };


    return (
        <AuthContext.Provider value={{user, login, logout, loading}}>
            {!loading && children}
        </AuthContext.Provider>
    );


};


export {AuthContext, AuthProvider};

