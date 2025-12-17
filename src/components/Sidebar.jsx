
import { ListGroup, Button } from 'react-bootstrap';
import { useTodoContext } from '../context/TodoContext';

const Sidebar = ({ activeFilter, setActiveFilter, setShowAddSection }) => {
    const { sections } = useTodoContext();

    // console.log(sections)

    return (
        <div className="bg-light border-end" style={{ height: '100vh', minHeight: '100%', padding: '20px' }}>
            <h4 className="mb-4">Todo App</h4>

            <div className="d-grid gap-2 mb-3">
                <Button variant="primary" onClick={() => setShowAddSection(true)}>
                    + New Section
                </Button>
            </div>

            <ListGroup >
                <ListGroup.Item
                    action
                    active={activeFilter.type === 'all'}
                    onClick={() => setActiveFilter({ type: 'all' })}
                >
                    All Tasks
                </ListGroup.Item>
                <ListGroup.Item
                    action
                    active={activeFilter.type === 'standalone'}
                    onClick={() => setActiveFilter({ type: 'standalone' })}
                >
                    Standalone
                </ListGroup.Item>
            </ListGroup>

            <h6 className="mt-4 text-muted">Projects</h6>
            <ListGroup>
                {sections?.map(section => (
                    <ListGroup.Item
                        key={section.id}
                        action
                        active={activeFilter.type === 'section' && activeFilter.id === section.id}
                        onClick={() => setActiveFilter({ type: 'section', id: section.id })}
                    >
                        {section.title}
                    </ListGroup.Item>
                ))}
            </ListGroup>
        </div>
    );
};

export default Sidebar;
