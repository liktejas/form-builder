import React, { useState, useCallback, useEffect } from "react";
import { XMarkIcon, ChevronDownIcon, ArrowUturnLeftIcon, ArrowUturnRightIcon } from "@heroicons/react/24/outline";

const DragDropExample = () => {
  const [availableItems] = useState([
    { id: "text", name: "Text" },
    { id: "dropdown", name: "Dropdown" },
    { id: "checkbox", name: "Checkbox" },
    { id: "date", name: "Date" },
    { id: "file", name: "File" },
  ]);

  const [droppedItems, setDroppedItems] = useState([]);

  // Undo/Redo state
  const [history, setHistory] = useState([[]]); // Array of states
  const [currentIndex, setCurrentIndex] = useState(0); // Current position in history

  // Track drag state for reordering
  const [draggingIndex, setDraggingIndex] = useState(null);
  const [draggingFromDropped, setDraggingFromDropped] = useState(false);

  const generateUniqueId = (baseId) =>
    `${baseId}-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  useEffect(() => {
    // Don't add to history if this is the initial render or we're time traveling
    if (history[currentIndex] === droppedItems) return;
    
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(droppedItems);
    setHistory(newHistory);
    setCurrentIndex(newHistory.length - 1);
  }, [droppedItems]);

  // Undo function
  const undo = useCallback(() => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setDroppedItems(history[newIndex]);
    }
  }, [currentIndex, history]);

  // Redo function
  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setDroppedItems(history[newIndex]);
    }
  }, [currentIndex, history]);

  // dragging from available items or dropped items
  const handleDragStart = (e, item, idx = null, fromDropped = false) => {
    // store full item payload so drop from left can read it
    e.dataTransfer.setData("application/json", JSON.stringify(item));
    e.dataTransfer.effectAllowed = fromDropped ? "move" : "copy";

    // keep drag index in state for reordering on same-list drags
    setDraggingIndex(idx);
    setDraggingFromDropped(fromDropped);
  };

  const handleDragEnd = () => {
    setDraggingIndex(null);
    setDraggingFromDropped(false);
  };

  // When dragging over the drop zone (container) - allow drop
  const handleDropZoneDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  // Drop into container: either add new item (from left) or finalize move (from dropped)
  const handleDrop = (e) => {
    e.preventDefault();
    try {
      const data = e.dataTransfer.getData("application/json");
      if (!data) return;

      const item = JSON.parse(data);

      // If dragging from available list, append a copy
      if (!draggingFromDropped) {
        const newItem = { ...item, id: generateUniqueId(item.id) };
        setDroppedItems((prev) => [...prev, newItem]);
      } else {
        // if draggingFromDropped, we likely already reordered during onDragOver of items
        // ensure indexes cleaned up
      }
    } catch (err) {
      console.error("Drop parse error:", err);
    } finally {
      handleDragEnd();
    }
  };

  // Reorder logic: called when dragging over a dropped item
  const handleItemDragOver = (e, hoverIndex) => {
    e.preventDefault();

    // only perform reorder while dragging an existing dropped item
    if (draggingFromDropped && draggingIndex !== null && draggingIndex !== hoverIndex) {
      setDroppedItems((prev) => {
        const next = [...prev];
        const [moved] = next.splice(draggingIndex, 1);
        // adjust if removing before the hover index
        next.splice(hoverIndex, 0, moved);
        return next;
      });
      // update draggingIndex so further dragOver events reorder relative to new position
      setDraggingIndex(hoverIndex);
    }
  };

  // Remove item handler that will be tracked in history
  const handleRemoveItem = (id) => {
    setDroppedItems(prev => prev.filter(item => item.id !== id));
  };

  // Allow dropping into empty space of the drop zone by handling dragOver and drop on zone
  return (
    <div className="flex gap-8 p-8 min-h-screen bg-gray-100 text-gray-800">
      {/* Left Section - source */}
      <div className="w-1/2 bg-white rounded-2xl shadow p-4">
        <h2 className="text-lg font-semibold mb-4">Available Elements</h2>
        <div>
          {availableItems.map((item) => (
            <div
              key={item.id}
              draggable
              onDragStart={(e) => handleDragStart(e, item, null, false)}
              onDragEnd={handleDragEnd}
              className="p-3 mb-2 bg-blue-100 border border-blue-300 rounded-lg cursor-grab hover:bg-blue-200 transition-colors"
            >
              {item.name}
            </div>
          ))}
        </div>
      </div>

      {/* Right Section - drop zone */}
      <div className="w-1/2 bg-white rounded-2xl shadow p-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">Dropped Elements</h2>
          
          {/* Undo/Redo Controls */}
          <div className="flex gap-2">
            <button
              onClick={undo}
              disabled={currentIndex === 0}
              className={`p-2 rounded-lg ${
                currentIndex === 0 
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 cursor-pointer"
              }`}
              title="Undo (Ctrl+Z)"
            >
              <ArrowUturnLeftIcon className="h-5 w-5" />
            </button>
            <button
              onClick={redo}
              disabled={currentIndex === history.length - 1}
              className={`p-2 rounded-lg ${
                currentIndex === history.length - 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed" 
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300 cursor-pointer"
              }`}
              title="Redo (Ctrl+Y or Ctrl+Shift+Z)"
            >
              <ArrowUturnRightIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          onDragOver={handleDropZoneDragOver}
          onDrop={handleDrop}
          className="min-h-[200px] p-2 border-2 border-dashed border-gray-300 rounded-lg"
        >
          {droppedItems.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              Drop elements here
            </div>
          )}

          {droppedItems.map((item, index) => (
            <DroppedItem
              key={item.id}
              unique={index.id}
              id={item?.id}
              index={index}
              draggingFromDropped={draggingFromDropped}
              dragIndex={draggingIndex}
              dragStart={(e) => handleDragStart(e, item, index, true)}
              dragEnd={handleDragEnd}
              dragOver={(e) => handleItemDragOver(e, index)}
              onRemove={handleRemoveItem}
              droppedItems={droppedItems}
              setDroppedItems={setDroppedItems}
              name={item?.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

const DroppedItem = ({unique, id, draggingFromDropped, index, dragIndex, dragStart, dragEnd, dragOver, name, droppedItems, setDroppedItems}) => {

  const [isOpen, setIsOpen] = useState(false)

  // const handleRemove = (id) => {
  //   console.log(id)
  //   const filteredItems = droppedItems.filter((item) => item.id !== id)
  //   setDroppedItems(filteredItems)
  // }

  const handleRemove = () => {
    onRemove(id);
  };

  return (
    <div
      draggable
      onDragStart={dragStart}
      onDragEnd={dragEnd}
      onDragOver={dragOver}
      className={`p-3 mb-2 bg-green-100 border border-green-300 rounded-lg cursor-grab ${
        dragIndex === index && draggingFromDropped ? "opacity-60" : ""
      }`}
    >
      <div className="flex justify-between">
        <div>{name}</div>
        <div className="flex gap-3">
          <button onClick={() => setIsOpen(!isOpen)} className="cursor-pointer"><ChevronDownIcon className="h-6 w-6 text-gray-500" /></button>
          <button onClick={handleRemove} className="cursor-pointer"><XMarkIcon className="h-6 w-6 text-gray-500" /></button>
        </div>
      </div>
      {isOpen && (
        <div className="mt-2 p-2 bg-green-50 rounded border border-green-200">
          Configurable options for {name} would go here
        </div>
      )}
    </div>
  );
}

export default DragDropExample;
