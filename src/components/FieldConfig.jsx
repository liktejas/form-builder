import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setItemsDropped } from "../features/forms";

const FieldConfig = ({ item }) => {
  const dispatch = useDispatch();
  const droppedItems = useSelector((state) => state.forms.droppedItems);

  const updateField = (field, value) => {
    const updated = droppedItems.map((f) =>
      f.id === item.id ? { ...f, [field]: value } : f
    );
    dispatch(setItemsDropped(updated));
  };

  return (
    <div className="space-y-3">
      {/* Label */}
      {console.log(item)}
      <div>
        <label className="text-sm font-medium">Label</label>
        <input
          className="border rounded w-full p-1"
          value={item.label}
          onChange={(e) => updateField("label", e.target.value)}
        />
      </div>

      {/* Required */}
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={item.required}
          onChange={(e) => updateField("required", e.target.checked)}
        />
        <label>Required</label>
      </div>

      {/* Placeholder */}
      {["text", "date", "file"].includes(item.type) && (
        <div>
          <label className="text-sm font-medium">Placeholder</label>
          <input
            className="border rounded w-full p-1"
            value={item.placeholder}
            onChange={(e) => updateField("placeholder", e.target.value)}
          />
        </div>
      )}

      {item.type === "dropdown" && <DropdownOptions item={item} />}
    </div>
  );
};

export default FieldConfig;

const DropdownOptions = ({ item }) => {
  const dispatch = useDispatch();
  const droppedItems = useSelector((state) => state.forms.droppedItems);

  const updateOptions = (options) => {
    const updated = droppedItems.map((f) =>
      f.id === item.id ? { ...f, options } : f
    );
    dispatch(setItemsDropped(updated));
  };

  const addOption = () => {
    updateOptions([
      ...item.options,
      { id: Math.random().toString(36).slice(2, 8), value: "" },
    ]);
  };

  const updateOptionValue = (optId, value) => {
    updateOptions(
      item.options.map((o) => (o.id === optId ? { ...o, value } : o))
    );
  };

  const removeOption = (optId) => {
    updateOptions(item.options.filter((o) => o.id !== optId));
  };

  return (
    <div>
      <button
        onClick={addOption}
        className="border bg-green-500 text-black px-2 py-1 rounded"
      >
        Add Option
      </button>

      <div className="mt-2 space-y-2">
        {item.options.map((opt) => (
          <div key={opt.id} className="flex gap-2 items-center">
            <input
              className="border p-1 rounded w-full"
              value={opt.value}
              onChange={(e) => updateOptionValue(opt.id, e.target.value)}
            />
            <button
              className="bg-red-500 text-white px-2 py-1 rounded"
              onClick={() => removeOption(opt.id)}
            >
              X
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
