import React , { useState } from "react";

const Form = () => {

    const [inputValue , setInputValue] = useState<string>("")


    const handleChange = (e : React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value)
    }

    const handleSubmit = (e : React.FormEvent<HTMLFormElement>) => {
        e.preventDefault() // cancel the default behavior of form tag
        alert(`Submitted : ${inputValue}`)
    }

  return (
    <form onSubmit={handleSubmit} className="p-6 bg-gray-200 rounded-lg shadow-lg space-y-4">
      <input value={inputValue} onChange={handleChange} type="text" placeholder="Enter something..." className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
      <button
      type="submit"
      className="px-4 py-2 bg-blue-500 text-white rounded-lg"
      >
        Submit
      </button>
    </form>
  );
};

export default Form;
