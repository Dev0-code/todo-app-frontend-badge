
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { useSections } from "../hooks/useSections";
import { useTodos } from "../hooks/useTodos";


const TodoContext = createContext(null);


export const useTodoContext = () => {
    return useContext(TodoContext);
};

const INITIAL_SECTIONS = [
    {
        id: 's1',
        title: 'Work',
        todos: [
            { id: 't1', text: 'Finish report', completed: false, description: 'Q4 Financials', tags: ['urgent'] },
            { id: 't2', text: 'Send email', completed: true, description: 'To manager', tags: [] }
        ]
    }
];

const INITIAL_SINGLE_TODOS = [
    { id: 't3', text: 'Buy milk', completed: false, description: '', tags: ['personal'] }
];

export const TodoProvider = ({ children }) => {

    const [sections, setSections] = useLocalStorage("todo-sections", INITIAL_SECTIONS);

    const [singleTodos, setSingleTodos] = useLocalStorage("todo-single", INITIAL_SINGLE_TODOS);


    const sectionActions = useSections(
        sections,
        setSections
    );
    const todoActions = useTodos(
        sections,
        setSections,
        singleTodos,
        setSingleTodos
    );


    const contextValue = {
        sections,
        singleTodos,
        ...sectionActions,
        ...todoActions
    };

    return (
        <TodoContext.Provider value={contextValue}>
            {children}
        </TodoContext.Provider>
    );
};
