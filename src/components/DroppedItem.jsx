import { useState } from "react"
import { XMarkIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useSelector, useDispatch } from "react-redux";
import { setItemsDropped } from '../features/forms';

const DroppedItem = ({ unique, id, index, dragStart, dragEnd, dragOver, name }) => {

    const dispatch = useDispatch();

    const { droppedItems, draggingFromDropped, draggingIndex } = useSelector( ( state ) => state.forms )

    const [isOpen, setIsOpen] = useState(false)

    const handleRemove = () => {
        console.log(id)
        const filteredItems = droppedItems.filter((item) => item.id !== id)
        dispatch( setItemsDropped( filteredItems ) );
    }

    return (
        <div
            draggable
            onDragStart={dragStart}
            onDragEnd={dragEnd}
            onDragOver={dragOver}
            className={`p-3 mb-2 bg-green-100 border border-green-300 rounded-lg cursor-grab ${draggingIndex === index && draggingFromDropped ? "opacity-60" : ""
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
                    {name === 'Dropdown' && <DropdownOptions />}
                </div>
            )}
        </div>
    );
}

const DropdownOptions = () => {
  const [dropdownOption, setDropdownElements] = useState(0);

  return (
    <>
      <p>{dropdownOption}</p>
      <button className="button cursor-pointer bg-green-400 rounded-md text-white p-1.5" onClick={() => setDropdownElements(dropdownOption + 1)}>+</button>
      <button className="button cursor-pointer bg-red-400 rounded-md text-white p-1.5" onClick={() => setDropdownElements(dropdownOption - 1)}>-</button>
    </>
  );
}

export default DroppedItem;