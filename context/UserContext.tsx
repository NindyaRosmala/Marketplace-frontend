"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface UserContextType {
  type: "buyer" | "seller" | null;
  setType: (type: "buyer" | "seller") => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [type, setType] = useState<"buyer" | "seller" | null>(null);

    useEffect(() => {
        const savedType = localStorage.getItem("role") as "buyer" | "seller" | null;
        if (savedType) setType(savedType);
    }, []);

    return (
        <UserContext.Provider value={{ type, setType }}>
        {children}
        </UserContext.Provider>
    );
    }

    export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error("useUser must be used inside UserProvider");
    return context;
    };
