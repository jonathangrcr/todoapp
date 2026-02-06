import {createContext} from "react";

const RootContext = createContext({
    items: [],
    onTodoAdded: () => {},
    onTodoRemoved: () => {}
});

export function RootContextProvider({children}) {
    
    const context = {
        items: [],
        onTodoAdded: () => {},
        onTodoRemoved: () => {}
    }
    
    return (
        <RootContext value={context}>
            {children}
        </RootContext>
    )
}