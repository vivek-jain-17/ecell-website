"use client";
import { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

interface InputSet {
  id: number;
  name: string;
  position: string;
  photo: string;
  year: string;
}

async function addDataToFirestore(data: InputSet[]) {
  try {
    const promises = data.map((entry) =>
      addDoc(collection(db, "messages"), {
        name: entry.name,
        position: entry.position,
        photo: entry.photo,
        year: entry.year,
      })
    );
    await Promise.all(promises);
    console.log("Documents successfully added");
    return true;
  } catch (error) {
    console.error("Error adding documents: ", error);
    return false;
  }
}

export default function Admin() {
  const [inputSets, setInputSets] = useState<InputSet[]>([
    { id: 1, name: "", position: "", photo: "", year: "" },
  ]);

  const addMoreInputs = () => {
    const newId = inputSets[inputSets.length - 1]?.id + 1 || 1;
    setInputSets([
      ...inputSets,
      { id: newId, name: "", position: "", photo: "", year: "" },
    ]);
  };

  const handleInputChange = (
    id: number,
    field: keyof InputSet,
    value: string
  ) => {
    setInputSets((prevSets) =>
      prevSets.map((set) => (set.id === id ? { ...set, [field]: value } : set))
    );
  };

  const handleSubmit = async () => {
    if (inputSets.some((set) => !set.name || !set.position || !set.year)) {
      alert("Please fill in all required fields.");
      return;
    }

    if (await addDataToFirestore(inputSets)) {
      alert("Data submitted successfully!");
    } else {
      alert("Failed to submit data.");
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-10 bg-gray-100">
      <div className="w-1/2 space-y-6 border-[1px] bg-white border-gray-300 rounded-sm p-8 shadow-lg">
        <h2 className="text-2xl font-semibold mb-12 text-center">
          Add New Members
        </h2>
        {inputSets.map((set) => (
          <div key={set.id}>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Name
            </label>
            <input
              type="text"
              value={set.name}
              onChange={(e) => handleInputChange(set.id, "name", e.target.value)}
              className="bg-gray-50 mb-4 border border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 p-2.5"
              placeholder="John..."
              required
            />

            <label className="block mb-2 text-sm font-medium text-gray-900">
              Position Name
            </label>
            <input
              type="text"
              value={set.position}
              onChange={(e) =>
                handleInputChange(set.id, "position", e.target.value)
              }
              className="bg-gray-50 border mb-4 border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 p-2.5"
              placeholder="Web Manager..."
              required
            />

            <label className="block mb-2 text-sm font-medium text-gray-900">
              Year
            </label>
            <input
              type="text"
              value={set.year}
              onChange={(e) => handleInputChange(set.id, "year", e.target.value)}
              className="bg-gray-50 border mb-4 border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 p-2.5"
              placeholder="2025..."
              required
            />

            <label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleInputChange(
                    set.id,
                    "photo",
                    e.target.files?.[0]?.name || ""
                  )
                }
                className="text-sm file:mr-5 file:py-2 file:px-6 file:rounded-sm file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:cursor-pointer hover:file:bg-amber-50 hover:file:text-amber-700"
              />
            </label>
          </div>
        ))}

        <div className="flex gap-4">
          <button
            onClick={addMoreInputs}
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
          >
            + Add More
          </button>
          <button
            onClick={handleSubmit}
            className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 transition-colors"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
