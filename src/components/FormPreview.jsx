const FormPreview = ({ fields }) => {
  return (
    <form className="space-y-4">
      {fields.map((field) => {
        switch (field.type) {

          case "text":
            return (
              <div key={field.id} className="flex flex-col">
                <label className="font-medium mb-1">
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                <input
                  type="text"
                  placeholder={field.placeholder}
                  required={field.required}
                  className="border rounded px-3 py-2"
                />
              </div>
            );

          case "dropdown":
            return (
              <div key={field.id} className="flex flex-col">
                <label className="font-medium mb-1">
                  {field.label}
                  {field.required && <span className="text-red-500"> *</span>}
                </label>
                <select
                  required={field.required}
                  className="border rounded px-3 py-2"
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

          default:
            return null;
        }
      })}
    </form>
  );
}

export default FormPreview;