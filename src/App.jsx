import { useState, useEffect, useCallback } from "react";
import {
  XMarkIcon,
  ChevronUpIcon,
  ChevronDownIcon,
  ArrowUturnLeftIcon,
  ArrowUturnRightIcon,
  ArrowDownTrayIcon,
  ArrowUpTrayIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";

import { useSelector, useDispatch } from "react-redux";
import {
  setItemsDropped,
  setHistory,
  setCurrentIndex,
  setDraggingIndex,
  setDraggingFromDropped,
  setPreview,
  setSaved
} from "./features/forms";

import FieldConfig from "./components/FieldConfig";
import FormPreview from "./components/FormPreview";

import { generateUniqueId } from './functions';

const DragDrop = () => {
  const dispatch = useDispatch();
  const {
    availableItems,
    droppedItems,
    history,
    currentIndex,
    draggingIndex,
    draggingFromDropped,
    preview,
    isSaved,
  } = useSelector((state) => state.forms);

  // Get Saved Form Data.
  useEffect(() => {
    let storedData = localStorage.getItem('formBuilderData');
    if ( ! storedData ) return;
    storedData = JSON.parse(storedData);
    dispatch(setSaved(true));
    dispatch(setItemsDropped(storedData));
  }, []);

  // Undo Redo History.
  useEffect(() => {
    if (history[currentIndex] === droppedItems) return;

    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push(droppedItems);
    dispatch(setHistory(newHistory));
    dispatch(setCurrentIndex(newHistory.length - 1));
  }, [droppedItems]);

  // Undo.
  const undo = useCallback(() => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      dispatch(setCurrentIndex(newIndex));
      dispatch(setItemsDropped(history[newIndex]));
    }
  }, [currentIndex, history]);

  // Redo.
  const redo = useCallback(() => {
    if (currentIndex < history.length - 1) {
      const newIndex = currentIndex + 1;
      dispatch(setCurrentIndex(newIndex));
      dispatch(setItemsDropped(history[newIndex]));
    }
  }, [currentIndex, history]);

  // Drag.
  const handleDragStart = (e, item, idx = null, fromDropped = false) => {
    e.dataTransfer.setData("application/json", JSON.stringify(item));
    e.dataTransfer.effectAllowed = fromDropped ? "move" : "copy";

    dispatch(setDraggingIndex(idx));
    dispatch(setDraggingFromDropped(fromDropped));
  };

  const handleDragEnd = () => {
    dispatch(setDraggingIndex(null));
    dispatch(setDraggingFromDropped(false));
  };

  const handleDropZoneDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleDrop = (e) => {
    e.preventDefault();

    try {
      const data = e.dataTransfer.getData("application/json");
      if (!data) return;

      const item = JSON.parse(data);

      if (!draggingFromDropped) {
        const newItem = {
          id: generateUniqueId(item.id),
          type: item.id,
          name: item.name,
          label: "",
          required: false,
          placeholder: "",
          options: [],
        };

        dispatch(setItemsDropped([...droppedItems, newItem]));
      }
    } catch (err) {
      console.error("Drop error:", err);
    } finally {
      handleDragEnd();
    }
  };

  const handleItemDragOver = (e, hoverIndex) => {
    e.preventDefault();

    if (
      draggingFromDropped &&
      draggingIndex !== null &&
      draggingIndex !== hoverIndex
    ) {
      const reordered = [...droppedItems];
      const [moved] = reordered.splice(draggingIndex, 1);
      reordered.splice(hoverIndex, 0, moved);

      dispatch(setItemsDropped(reordered));
      dispatch(setDraggingIndex(hoverIndex));
    }
  };

  // Remove Dropped Item.
  const handleRemoveItem = (id) => {
    dispatch(setItemsDropped(droppedItems.filter((i) => i.id !== id)));
  };

  const exportJSON = () => {
    const dataStr = JSON.stringify(droppedItems, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "form-builder-structure.json";
    link.click();
  };

  const importJSON = (e) => {

    const file = e.target.files[0];
    if (!file) return;

    const validExtensions = ['json'];
    const fileExtension = file.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(fileExtension)) {
      alert("Please upload a valid (.json) file ");
      e.target.value = ""; // reset input
      return;
    }

    const reader = new FileReader();

    reader.onload = (event) => {

      console.log(event)

      const allowedTypes = [ 'checkbox', 'dropdown', 'date', 'text', 'file' ];

      try {
        const json = JSON.parse(event.target.result);

        if ( ! Array.isArray( json ) ) {
          alert("Invalid JSON file");
          return;
        }

        const isAllowed = json.every((item) => {
          return allowedTypes.includes(item.type);
        })

        if ( ! isAllowed ) {
          alert("Invalid JSON file");
          return;
        };

        dispatch(setItemsDropped(json));
      } catch (err) {
        console.error(err)
        alert("Invalid JSON file");
      }
    };

    reader.readAsText(file);
  }

  const saveForm = () => {
    const convertedDroppedItems = JSON.stringify(droppedItems);
    localStorage.setItem('formBuilderData', convertedDroppedItems);
    dispatch( setSaved( true ) );
    alert('Form Saved');
  }

  const deleteForm = () => {
    localStorage.removeItem('formBuilderData');
    dispatch( setItemsDropped([]) );
    dispatch( setSaved( false ) );
    alert('Form Deleted');
  }

  return (
    <div className="flex gap-8 p-8 min-h-screen bg-gray-100 text-gray-800">
      {/* Left: Available items */}
      <div className="w-1/2 bg-white shadow rounded-2xl p-4 self-start relative">
        <h2 className="text-lg font-semibold mb-4">Available Elements</h2>

        {availableItems.map((item) => (
          <div
            key={item.id}
            draggable
            onDragStart={(e) => handleDragStart(e, item, null, false)}
            onDragEnd={handleDragEnd}
            className="p-3 mb-2 bg-blue-100 border border-blue-300 rounded-lg cursor-grab hover:bg-blue-200"
          >
            {item.name}
          </div>
        ))}

        {preview && (
          <div className="flex flex-col gap-4 text-white justify-center items-center absolute top-0 left-0 w-full h-full rounded-2xl bg-gray-700/70">
            <InformationCircleIcon className="h-10 w-10" />
            <p className="text-white font-bold">Cannot modify form structure in preview mode</p>
          </div>
        )}
      </div>

      {/* Right: Drop zone */}
      <div className="w-1/2 bg-white shadow rounded-2xl p-4">
        <div className="flex justify-between mb-4 border border-gray-200 p-3 rounded-md">
          <div className="flex items-center gap-2.5">
            <label>Preview</label>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                value={preview}
                className="sr-only peer"
                onChange={() => dispatch(setPreview(!preview))}
              />
              <div className="w-9 h-5 bg-gray-200 hover:bg-gray-300 peer-focus:outline-0 peer-focus:ring-transparent rounded-full peer transition-all ease-in-out duration-500 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 hover:peer-checked:bg-indigo-700"></div>
            </label>
          </div>
          <div className="flex gap-3">
            {droppedItems.length > 0 && <button onClick={saveForm} className="p-2 bg-green-500 text-white rounded-md cursor-pointer">Save</button>}
            {isSaved && <button onClick={deleteForm} className="p-2 bg-red-500 text-white rounded-md cursor-pointer">Delete</button>}
            <label className="cursor-pointer border border-gray-400 p-2 rounded-full">
              <ArrowUpTrayIcon className="h-5 w-5" />
              <input
                type="file"
                accept="application/json"
                onChange={importJSON}
                className="hidden"
              />
            </label>
            <label onClick={exportJSON} className="cursor-pointer border border-gray-400 p-2 rounded-full">
              <ArrowDownTrayIcon className="h-5 w-5" />
            </label>
          </div>
        </div>

        {!preview && (
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Dropped Elements</h2>

            <div className="flex gap-2">
              <button
                onClick={undo}
                disabled={currentIndex === 1}
                className={`p-2 rounded-lg ${currentIndex === 1 ? 'bg-gray-100 text-gray-300 cursor-not-allowed' : 'bg-gray-200 cursor-pointer'}`}
              >
                <ArrowUturnLeftIcon className="h-5 w-5" />
              </button>

              <button
                onClick={redo}
                disabled={currentIndex === history.length - 1}
                className={`p-2 rounded-lg ${currentIndex === history.length - 1 ? 'bg-gray-100 text-gray-300 cursor-not-allowed' : 'bg-gray-200 cursor-pointer'}`}
              >
                <ArrowUturnRightIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {!preview && (
          <div
            onDragOver={handleDropZoneDragOver}
            onDrop={handleDrop}
            className="min-h-[200px] p-3 border-2 border-dashed rounded-lg"
          >
            {droppedItems.length === 0 && (
              <p className="text-center text-gray-500">Drop elements here</p>
            )}

            {droppedItems.map((item, index) => (
              <DroppedItem
                key={item.id}
                item={item}
                index={index}
                dragIndex={draggingIndex}
                draggingFromDropped={draggingFromDropped}
                dragStart={(e) => handleDragStart(e, item, index, true)}
                dragEnd={handleDragEnd}
                dragOver={(e) => handleItemDragOver(e, index)}
                onRemove={handleRemoveItem}
              />
            ))}
          </div>
        )}

        {console.log(droppedItems)}

        {preview && <FormPreview fields={droppedItems} />}

        {/* JSON OUTPUT */}
        {/* <pre className="mt-6 bg-gray-900 text-white p-4 rounded-lg text-sm">
          {JSON.stringify(droppedItems, null, 2)}
        </pre> */}
      </div>
    </div>
  );
};

export default DragDrop;

const DroppedItem = ({
  item,
  index,
  dragIndex,
  draggingFromDropped,
  dragStart,
  dragEnd,
  dragOver,
  onRemove,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      draggable
      onDragStart={dragStart}
      onDragEnd={dragEnd}
      onDragOver={dragOver}
      className={`p-3 mb-3 bg-green-100 border border-green-300 rounded-lg ${dragIndex === index && draggingFromDropped ? "opacity-60" : ""
        }`}
    >
      <div className="flex justify-between">
        <strong>{item.name}</strong>

        <div className="flex gap-3">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen && <ChevronUpIcon className="h-6 w-6 text-gray-500 cursor-pointer" />}
            {!isOpen && <ChevronDownIcon className="h-6 w-6 text-gray-500 cursor-pointer" />}
          </button>

          <button onClick={() => onRemove(item.id)}>
            <XMarkIcon className="h-6 w-6 text-gray-500 cursor-pointer" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="mt-2 p-2 bg-green-50 border rounded">
          <FieldConfig item={item} />
        </div>
      )}
    </div>
  );
};
