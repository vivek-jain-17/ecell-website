"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { db, auth } from "@/lib/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

interface InputSet {
  id: number;
  name: string;
  position: string;
  photo: File | null;
  year: string;
}

async function addDataToFirestore(data: InputSet[]) {
  try {
    const promises = data.map(async (entry) => {
      // Create FormData and append the file
      const formData = new FormData();
      if (entry.photo) {
        formData.append("file", entry.photo);
      }

      const result = await fetch("/api", {
        method: "POST",
        body: formData,
      });

      const responseData = await result.json();

      await addDoc(collection(db, "team"), {
        name: entry.name,
        position: entry.position,
        photo: responseData.url,
        year: entry.year,
      });
    });
    await Promise.all(promises);
    console.log("Documents successfully added");
    return true;
  } catch (error) {
    console.error("Error adding documents: ", error);
    return false;
  }
}

export default function Upload() {
  const [inputSets, setInputSets] = useState<InputSet[]>([
    { id: 1, name: "", position: "", photo: null, year: "" },
  ]);
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        router.push("/admin");
      }
    });

    return () => unsubscribe();
  }, [router]);

  async function handleLogout() {
    await auth.signOut();
  }

  const addMoreInputs = () => {
    const newId = inputSets[inputSets.length - 1]?.id + 1 || 1;
    setInputSets([
      ...inputSets,
      { id: newId, name: "", position: "", photo: null, year: "" },
    ]);
  };

  const handleInputChange = (
    id: number,
    field: keyof InputSet,
    value: string | File | null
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
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center py-10 bg-gray-100">
      <div className="w-1/2 space-y-6 border-[1px] bg-white border-gray-300 rounded-sm p-8 shadow-lg">
        <h2 className="text-2xl font-semibold mb-12 text-center">
          Add Team Members
        </h2>
        {inputSets.map((set) => (
          <div key={set.id}>
            <label className="block mb-2 text-sm font-medium text-gray-900">
              Name
            </label>
            <input
              type="text"
              value={set.name}
              onChange={(e) =>
                handleInputChange(set.id, "name", e.target.value)
              }
              className="bg-gray-50 mb-4 border border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 p-2.5"
              placeholder="Tejas..."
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

            <label className="mb-2 text-sm font-medium flex text-gray-900">
              Year &nbsp;<p className="text-gray-500">Format: YYYY-YY</p>
            </label>
            <input
              type="text"
              value={set.year}
              onChange={(e) =>
                handleInputChange(set.id, "year", e.target.value)
              }
              className="bg-gray-50 border mb-4 border-gray-300 text-gray-900 text-sm rounded-sm focus:ring-blue-500 focus:border-blue-500 block w-full pl-4 p-2.5"
              placeholder="2024-25..."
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
                    e.target.files?.[0] || null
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
      <button
        className="bg-red-700 px-5 py-2 absolute bottom-5 right-5 text-white rounded-sm"
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  );
}
