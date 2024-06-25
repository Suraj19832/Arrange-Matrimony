import { createContext, useEffect, useState } from "react";

export const AppContext = createContext();

export const AppContextProvider = ({ children, loggedIn }) => {
    const [userData, setUserData] = useState([]);
    const [isLoggedIn, setIsLoggedIn] = useState(false);


    useEffect(() => {
        setIsLoggedIn(loggedIn);
        console.log(loggedIn,"<===================LOFFFFFFFFFFF")
    }, [loggedIn]);

    return (
        <AppContext.Provider
            value={{
                userData,
                setUserData,
                isLoggedIn,
                setIsLoggedIn
            }}
        >
            {children}
        </AppContext.Provider>
    );
};
