import React, { useState } from 'react';
import { ListGroup } from 'react-bootstrap';
import { useTodoContext } from '../context/TodoContext';
import TaskItem from './TaskItem';
import AddTaskModal from './AddTaskModal';

const TaskList = ({ activeFilter, filterTags }) => {
    const { sections, singleTodos } = useTodoContext();
    const [editingTask, setEditingTask] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);

    
    const getAllTasks = () => {
        let tasks = [];
        
        singleTodos?.forEach(t => tasks.push({ task: t, sectionId: null }));
        sections?.forEach(s => {
            s.todos.forEach(t => tasks.push({ task: t, sectionId: s.id }));
        });
        return tasks;
    };

    const getFilteredTasks = () => {
        let tasks = [];

        
        if (activeFilter.type === 'section') {
            const section = sections.find(s => s.id === activeFilter.id);
            if (section) {
                section.todos.forEach(t => tasks.push({ task: t, sectionId: section.id }));
            }
        } else if (activeFilter.type === 'standalone') {
            singleTodos?.forEach(t => tasks.push({ task: t, sectionId: null }));
        } else {
            
            tasks = getAllTasks();
        }

        
        if (filterTags && filterTags.length > 0) {
            tasks = tasks.filter(item => {
                const taskTags = item.task.tags || [];
                return filterTags.every(tag => taskTags.includes(tag));
            });
        }

        return tasks;
    };

    const tasks = getFilteredTasks();

    const handleEdit = (task, sectionId) => {
        setEditingTask({ ...task, currentSectionId: sectionId });
        setShowEditModal(true);
    };

    return (
        <>
            <ListGroup variant="flush" className="mt-3">
                {tasks.length > 0 ? (
                    tasks.map(item => (
                        <TaskItem
                            key={item.task.id}
                            task={item.task}
                            sectionId={item.sectionId}
                            onEdit={handleEdit}
                        />
                    ))
                ) : (
                    <div className="text-center text-muted mt-5">
                        <p>No tasks found.</p>
                    </div>
                )}
            </ListGroup>

            {editingTask && (
                <AddTaskModal
                    show={showEditModal}
                    handleClose={() => { setShowEditModal(false); setEditingTask(null); }}
                    initialData={editingTask}
                />
            )}
        </>
    );
};

export default TaskList;
