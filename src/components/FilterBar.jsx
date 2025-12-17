

import React from "react";
import { Badge } from "react-bootstrap";
import { useTodoContext } from "../context/TodoContext";

const FilterBar = ({ selectedTags, onToggleTag }) => {
  const { sections, singleTodos } = useTodoContext();

  
  const tags = [];

  
  singleTodos?.forEach(todo => {
    if (todo.tags) {
      todo.tags.forEach(tag => {
        if (!tags.includes(tag)) {
          tags.push(tag);
        }
      });
    }
  });
  
  sections?.forEach(section => {
    section.todos.forEach(todo => {
      if (todo.tags) {
        todo.tags.forEach(tag => {
          if (!tags.includes(tag)) {
            tags.push(tag);
          }
        });
      }
    });
  });

  
  if (tags.length === 0) return null;

  return (
    <div className="mb-3 d-flex gap-2 align-items-center flex-wrap">
      <small className="text-muted">Filter by Tags:</small>

      {tags.map(tag => {
        const isSelected = selectedTags.includes(tag);

        return (
          <Badge
            key={tag}
            bg={isSelected ? "primary" : "secondary"}
            className="p-2"
            style={{ cursor: "pointer", opacity: isSelected ? 1 : 0.7 }}
            onClick={() => onToggleTag(tag)}
          >
            #{tag} {isSelected && "x"}
          </Badge>
        );
      })}
    </div>
  );
};

export default FilterBar;
