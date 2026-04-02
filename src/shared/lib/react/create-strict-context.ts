import React from "react";

export const createStrictContext = <T>() => React.createContext<T | null>(null);
