import { useState } from "react";
import { useSelector } from "react-redux";

const FormPreview = ({ fields }) => {

  const {droppedItems} = useSelector((state) => state.forms)

  console.log(droppedItems.length)

  const [formData, setFormData] = useState({});

  const [checkboxData, setCheckboxData] = useState([]);

  const handleChange = (id, value) => {
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalData = {
      ...formData,
      ...checkboxData,
    };

    console.log("Form Submitted:", finalData);
  };

  if ( droppedItems.length === 0 ) {
    return (
      <p>No Elements used.</p>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 m-3 p-3 border border-gray-100 rounded-md">
      {fields.map((field) => {
        switch (field.type) {

          case "text":
            return (
              <div key={field.id} className="flex flex-col">
                <label className="block mb-2.5 text-sm font-medium text-gray-900">
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                <input
                  type="text"
                  className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl outline-0 focus-visible:border-blue-700 block w-full px-3 py-2.5 shadow-xs"
                  placeholder={field.placeholder}
                  required={field.required}
                  value={formData[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                />
              </div>
            );

          case "dropdown":
            return (
              <div key={field.id} className="flex flex-col">
                <label className="block mb-2.5 text-sm font-medium text-gray-900">
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                <select
                  required={field.required}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  className="block w-full px-3 py-2.5 bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl outline-0 focus-visible:border-blue-700 shadow-xs"
                >
                  <option value="">Select an option</option>

                  {field.options.map((opt, i) => (
                    <option key={i} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            );

          case "checkbox":
            return (
              <div key={field.id} className="flex flex-col">
                <div className="flex flex-col justify-center">
                  <label className="block mb-2.5 text-sm font-medium text-gray-900">
                    {field.label}
                    {field.required && <span className="text-red-500"> *</span>}
                  </label>
                  {field.options.map((opt, i) => {

                    const checkedValues = checkboxData[field.id] || [];

                    return (
                      <div className="flex items-center" key={i}>
                        <input
                          type="checkbox"
                          name={field.id}
                          value={opt.value}
                          className="w-4 h-4 border rounded-xs"
                          onChange={(e) => {
                            console.log(e);
                            const value = e.target.value;
                            const updatedValues = e.target.checked
                              ? [...checkedValues, value]
                              : checkedValues.filter((v) => v !== value);

                            setCheckboxData((prev) => ({
                              ...prev,
                              [field.id]: updatedValues,
                            }));

                          }}
                        />
                        <label className="select-none ms-2 text-sm font-medium text-gray-700">{opt.label}</label>
                      </div>
                    )
                  })}
                </div>
              </div>
            );

          case "date":
            return (
              <div key={field.id} className="flex flex-col">
                <div className="flex flex-col justify-center">
                  <label className="block mb-2.5 text-sm font-medium text-gray-900">
                    {field.label}
                    {field.required && <span className="text-red-500"> *</span>}
                  </label>
                  <input
                    type="date"
                    className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl outline-0 focus-visible:border-blue-700 block w-full px-3 py-2.5 shadow-xs"
                    onChange={(e) => handleChange(field.id, e.target.value)}
                  />
                </div>
              </div>
            );

          case "file":
            return (
              <div key={field.id} className="flex flex-col">
                <div className="flex flex-col justify-center">
                  <label className="block mb-2.5 text-sm font-medium text-gray-900">
                    {field.label}
                    {field.required && <span className="text-red-500"> *</span>}
                  </label>
                  <input
                    type="file"
                    className="bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl outline-0 focus-visible:border-blue-700 block w-full px-3 py-2.5 shadow-xs"
                    onChange={(e) => handleChange(field.id, e.target.value)}
                  />
                </div>
              </div>
            );

          default:
            return null;
        }
      })}

      <button
        type="submit"
        className="self-start bg-blue-600 text-white px-4 py-2 rounded shadow cursor-pointer"
      >
        Submit
      </button>

    </form>
  );
}

export default FormPreview;