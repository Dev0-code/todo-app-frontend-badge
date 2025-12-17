
export const useSections = (sections, setSections) => {

    const addSection = (title) => {
        const newSection = {
            id: Date.now().toString(), 
            title,
            todos: []
        };
        setSections([...sections, newSection]);
    };

    const deleteSection = (id) => {
        setSections(sections.filter(section => section.id !== id));
    };

    const editSection = (id, newTitle) => {
        setSections(sections.map(section =>
            section.id === id ? { ...section, title: newTitle } : section
        ));
    };

    return {
        addSection,
        deleteSection,
        editSection
    };
};
