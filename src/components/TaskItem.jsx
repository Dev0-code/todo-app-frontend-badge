import React from 'react';
import { ListGroup, Badge, Button, Form } from 'react-bootstrap';
import { useTodoContext } from '../context/TodoContext';

const TaskItem = ({ task, sectionId, onEdit }) => {
    const { toggleTodo, deleteTodo } = useTodoContext();

    const handleToggle = () => {
        toggleTodo(task.id, sectionId);
    };

    const handleDelete = () => {
            deleteTodo(task.id, sectionId);
    };

    return (
        <ListGroup.Item className="d-flex justify-content-between align-items-start">
            <div className="d-flex align-items-center" style={{ flex: 1 }}>
                <Form.Check
                    type="checkbox"
                    checked={task.completed}
                    onChange={handleToggle}
                    className="me-3"
                    style={{ transform: 'scale(1.2)' }}
                />
                <div>
                    <div style={{ textDecoration: task.completed ? 'line-through' : 'none', fontWeight: 'bold' }}>
                        {task.text}
                    </div>
                    {task.description && <div className="text-muted small mb-1">{task.description}</div>}

                    <div>
                        {task.tags && task.tags.map((tag, idx) => (
                            <Badge
                                bg="info"
                                className="me-1 text-dark"
                                key={idx}
                            >
                                #{tag}
                            </Badge>
                        ))}
                    </div>
                </div>
            </div>

            <div className="ms-3 d-flex gap-2">
                <Button variant="outline-primary" size="sm" onClick={() => onEdit(task, sectionId)}>
                    Edit
                </Button>
                <Button variant="outline-danger" size="sm" onClick={handleDelete}>
                    Delete
                </Button>
            </div>
        </ListGroup.Item>
    );
};

export default TaskItem;
