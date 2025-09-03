import { useState } from "react";
import "./add.css";

const Add = ({ slug, columns, setOpen, onAddUser }) => {
  const initialFormState = {
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    createdAt: "",
    verified: false,
  };

  const [formData, setFormData] = useState(initialFormState);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddUser(formData);
    setFormData(initialFormState);
    setOpen(false);
  };

  return (
    <div className="add">
      <div className="modal">
        <span className="close" onClick={() => setOpen(false)}>
          X
        </span>
        <h1>Add new {slug}</h1>
        <form onSubmit={handleSubmit}>
          {columns
            .filter((col) => col.field !== "id" && col.field !== "img")
            .map((column) => (
              <div className="item" key={column.field}>
                <label>{column.headerName}</label>
                <input
                  type={column.type === "number" ? "number" : "text"}
                  placeholder={column.field}
                  value={formData[column.field] || ""}
                  onChange={(e) =>
                    handleChange(
                      column.field,
                      column.type === "boolean"
                        ? e.target.checked
                        : e.target.value
                    )
                  }
                  {...(column.type === "boolean"
                    ? { checked: formData.verified }
                    : {})}
                />
              </div>
            ))}
          <button type="submit">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Add;
