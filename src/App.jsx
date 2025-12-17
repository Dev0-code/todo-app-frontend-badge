import React, { useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import Sidebar from './components/Sidebar';
import TaskList from './components/TaskList';
import FilterBar from './components/FilterBar';
import AddSectionModal from './components/AddSectionModal';
import AddTaskModal from './components/AddTaskModal';

function App() {
  const [activeFilter, setActiveFilter] = useState({ type: 'all' });
  const [filterTags, setFilterTags] = useState([]);

  const [showAddSection, setShowAddSection] = useState(false);
  const [showAddTask, setShowAddTask] = useState(false);

  const handleToggleTag = (tag) => {
    if (filterTags.includes(tag)) {
      setFilterTags(filterTags.filter(t => t !== tag));
    } else {
      setFilterTags([...filterTags, tag]);
    }
  };

  const getHeaderTitle = () => {
    if (activeFilter.type === 'all') return 'All Tasks';
    if (activeFilter.type === 'standalone') return 'Standalone Tasks';
    return 'Tasks';
  };

  return (
    <div className="d-flex overflow-hidden">
      <div style={{ width: '250px', flexShrink: 0 }}>
        <Sidebar
          activeFilter={activeFilter}
          setActiveFilter={(filter) => { setActiveFilter(filter); setFilterTags([]); }} // Reset tags when switching sections? Maybe better UX.
          setShowAddSection={setShowAddSection}
        />
      </div>


      <div className="flex-grow-1 p-4" style={{ height: '100vh', overflowY: 'auto' }}>
        <Container fluid>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2>{getHeaderTitle()}</h2>
            <Button variant="success" onClick={() => setShowAddTask(true)}>
              + Add Task
            </Button>
          </div>

          <FilterBar
            selectedTags={filterTags}
            onToggleTag={handleToggleTag}
          />

          <TaskList
            activeFilter={activeFilter}
            filterTags={filterTags}
          />
        </Container>
      </div>


      <AddSectionModal
        show={showAddSection}
        handleClose={() => setShowAddSection(false)}
      />

      <AddTaskModal
        show={showAddTask}
        handleClose={() => setShowAddTask(false)}
        defaultSectionId={activeFilter.type === 'section' ? activeFilter.id : null}
      />
    </div>
  );
}

export default App;
