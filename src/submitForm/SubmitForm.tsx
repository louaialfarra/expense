import { useState } from "react";

const SubmitForm = () => {
  const [expense, setExpense] = useState([
    {
      description: "this is desc 1 ",
      amount: 5,
      category: "milk",
    },
    {
      description: "this is desc 2 ",
      amount: 50,
      category: "chocoalte",
    },
    {
      description: "this is desc 3 ",
      amount: 840,
      category: "donkey",
    },
  ]);

  const [formData, setFormData] = useState({
    id: expense[length + 1],
    description: "",
    amount: "",
    category: "",
  });
  console.log(expense);

  const handleDesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setExpense([
      ...expense,
      { amount: 5, description: e.target.value, category: "dog" },
    ]);
  };
  return (
    <>
      <div className="m-3">
        <div className="mb-2">
          <label className="form-label">Description</label>
          <input
            className="form-control"
            type="text"
            onChange={handleDesChange}
          />
        </div>

        <label className="form-label">Amount</label>
        <input className="form-control" type="number" />
        <label className="form-label">Category</label>
        <select className="form-select">
          <option></option>
          <option>Milk</option>
          <option>Coffe</option>
        </select>
        <button className="btn btn-primary mt-3">SUBMIT</button>
      </div>
      <div>
        <table className="table">
          <thead>
            <tr>
              <th>Description</th>
              <th> Amount</th>
              <th>Category</th>
              <th>Remove</th>
            </tr>
          </thead>
          <tbody>
            {expense.map((item, index) => (
              <tr key={index}>
                <td>{item.description}</td>
                <td>{item.amount}</td>
                <td>{item.category}</td>
                <td>
                  <button className="btn btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default SubmitForm;
