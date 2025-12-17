import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useTodoContext } from '../context/TodoContext';

const AddTaskModal = ({ show, handleClose, initialData = null, defaultSectionId = null }) => {
    const { sections, addTodo, updateTodo } = useTodoContext();

    const [text, setText] = useState('');
    const [description, setDescription] = useState('');
    const [sectionId, setSectionId] = useState(''); 
    const [tags, setTags] = useState('');

    useEffect(() => {
        if (initialData) {
            setText(initialData.text);
            setDescription(initialData.description || '');
            setSectionId(initialData.sectionId || '');
            setTags(initialData.tags ? initialData.tags.join(', ') : '');
        } else {
            setText('');
            setDescription('');
            setSectionId(defaultSectionId || '');
            setTags('');
        }
    }, [initialData, defaultSectionId, show]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const tagArray = tags.split(',').map(t => t.trim()).filter(t => t);

        if (initialData) {
            updateTodo(initialData.id, { text, description, tags: tagArray }, initialData.currentSectionId);
        } else {
            addTodo(text, description, tagArray, sectionId || null);
        }
        handleClose();
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>{initialData ? 'Edit Task' : 'New Task'}</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Task Title</Form.Label>
                        <Form.Control
                            type="text"
                            required
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="e.g. Finish Report"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={3}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </Form.Group>

                    
                    {!initialData && (
                        <Form.Group className="mb-3">
                            <Form.Label>Project / Section</Form.Label>
                            <Form.Select value={sectionId} onChange={(e) => setSectionId(e.target.value)}>
                                <option value="">Standalone (No Project)</option>
                                {sections?.map(s => (
                                    <option key={s.id} value={s.id}>{s.title}</option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    )}

                    <Form.Group className="mb-3">
                        <Form.Label>Tags</Form.Label>
                        <Form.Control
                            type="text"
                            value={tags}
                            onChange={(e) => setTags(e.target.value)}
                            placeholder="urgent"
                        />
                    </Form.Group>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" type="submit">
                        {initialData ? 'Save Changes' : 'Create Task'}
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default AddTaskModal;
