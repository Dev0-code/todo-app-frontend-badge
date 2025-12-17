
export const useTodos = (sections, setSections, singleTodos, setSingleTodos) => {

    const createTodo = (text, description = "", tags = []) => ({ 
        id: Date.now().toString(), 
        text, 
        description, 
        completed: false, 
        tags 
    });

    const updateTodos = (sectionId, updateFn) => {
        if (sectionId) {
            setSections(
                sections.map(section =>
                    section.id === sectionId
                        ? { ...section, todos: updateFn(section.todos) }
                        : section
                )
            );
        } else {
            setSingleTodos(updateFn(singleTodos));
        }
    };

    const addTodo = (text, description, tags, sectionId = null) => {
        const newTodo = createTodo(text, description, tags);
        updateTodos(sectionId, todos => [...todos, newTodo]);
    };

    const deleteTodo = (todoId, sectionId = null) => {
        updateTodos(sectionId, todos =>
            todos.filter(todo => todo.id !== todoId)
        );
    };

    const updateTodo = (todoId, updates, sectionId = null) => {
        updateTodos(sectionId, todos =>
            todos.map(todo =>
                todo.id === todoId ? { ...todo, ...updates } : todo
            )
        );
    };

    const toggleTodo = (todoId, sectionId = null) => {
        updateTodos(sectionId, todos =>
            todos.map(todo =>
                todo.id === todoId
                    ? { ...todo, completed: !todo.completed }
                    : todo
            )
        );
    };

    const getTodo = (todoId, sectionId = null) => {
        if (sectionId) {
            return sections
                .find(section => section.id === sectionId)
                ?.todos.find(todo => todo.id === todoId);
        }
        return singleTodos.find(todo => todo.id === todoId);
    };

    const addTag = (todoId, tag, sectionId = null) => {
        const todo = getTodo(todoId, sectionId);
        if (todo && !todo.tags.includes(tag)) {
            updateTodo(todoId, { tags: [...todo.tags, tag] }, sectionId);
        }
    };

    const removeTag = (todoId, tag, sectionId = null) => {
        const todo = getTodo(todoId, sectionId);
        if (todo) {
            updateTodo(
                todoId,
                { tags: todo.tags.filter(t => t !== tag) },
                sectionId
            );
        }
    };

    return { addTodo, deleteTodo, updateTodo, toggleTodo, addTag, removeTag };
};
