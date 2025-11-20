import React, { useEffect, useState } from "react";
import { api, useClerkToken } from "../../utils/api";
import { useUser } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function StaffDashboard() {
  const getToken = useClerkToken();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const { isLoaded } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const token = await getToken();
        const res = await api.get("/api/staff/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setData(res.data);
      } catch (err) {
        if (err.response?.status === 403) {
          setError("Access denied.");
          navigate("/access-denied");
        } else {
          setError("Failed to load dashboard.");
          console.error(err);
        }
      }
    })();
  }, []);

  if (!isLoaded) return <p>Loading...</p>;

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Staff</h1>

      {/* Staff Info */}
      {error ? (
        <p className="text-red-500">{error}</p>
      ) : data ? (
        <div className="mb-8">
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Role:</strong> {data.role}</p>
        </div>
      ) : (
        <p>Loading...</p>
      )}

      {/* Classes Section */}
      <h2 className="text-xl font-semibold mb-4">Classes</h2>

      {data?.classes?.length === 0 && (
        <p className="text-gray-500">No classes assigned.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {data?.classes?.map((cls) => (
          <div
            key={cls.id}
            className="border rounded-md shadow-sm p-6 bg-white hover:shadow-sm w-full max-w-md transition"
          >
            <h3 className="text-xl font-semibold">{cls.name}</h3>
            <p className="text-gray-600 mt-1 mb-5">{cls.subject}</p>

            <div className="flex gap-3 mt-3">
    <button
  onClick={async () => {
    try {
      const token = await getToken();

      const res = await api.post(
        "/api/staff/start-session",
        { classId: cls.id },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Session Started", {description: `Session Code: ${res.data.session.session_code}`});
    } catch (err) {
    toast.error(
        err.response?.data?.error || "Error starting session"
      );
    }
  }}
  className="px-2 py-1 text-sm w-full border  bg-gray-800 text-white hover:bg-black transition rounded-sm cursor-pointer"
>
  Take Attendance
</button>


              <button
                className="px-2 py-1 text-sm w-full border border-red-500 text-white rounded-sm
                bg-rose-400 cursor-pointer hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
