import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { useTodoContext } from '../context/TodoContext';

const AddSectionModal = ({ show, handleClose }) => {
    const { addSection } = useTodoContext();
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (title.trim()) {
            addSection(title);
            setTitle('');
            handleClose();
        }
    };

    return (
        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
                <Modal.Title>New Section</Modal.Title>
            </Modal.Header>
            <Form onSubmit={handleSubmit}>
                <Modal.Body>
                    <Form.Group className="mb-3">
                        <Form.Label>Section Title</Form.Label>
                        <Form.Control
                            type="text"
                            required
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Work, Personal"
                        />
                    </Form.Group>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button variant="primary" type="submit">
                        Create Section
                    </Button>
                </Modal.Footer>
            </Form>
        </Modal>
    );
};

export default AddSectionModal;
