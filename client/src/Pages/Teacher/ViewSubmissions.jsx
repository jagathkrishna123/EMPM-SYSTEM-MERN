import axios from "axios";
import React, {
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

const ViewSubmissions = () => {

  const { id } = useParams();

  const [submissions, setSubmissions] =
    useState([]);


// FETCH
  const fetchSubmissions = async () => {
    try {

      const response = await axios.get(
        `http://localhost:5000/api/submissions/${id}`
      );

      setSubmissions(
        response.data.submissions
      );

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSubmissions();
  }, []);


// EVALUATE
  const evaluateSubmission = async (
    submissionId,
    marks,
    feedback
  ) => {
    try {

      await axios.put(
        `http://localhost:5000/api/submissions/${submissionId}`,
        {
          marks,
          feedback,
        }
      );

      fetchSubmissions();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-10">

      <h2 className="text-3xl font-bold mb-8">
        Student Submissions
      </h2>

      <div className="space-y-6">

        {submissions.map((submission) => (
          <div
            key={submission._id}
            className="bg-white p-6 rounded-2xl shadow-lg"
          >

            <h2 className="text-xl font-bold">
              {submission.studentName}
            </h2>

            <p className="mt-4">
              {submission.answer}
            </p>

            <div className="mt-5 flex gap-4">

              <input
                type="number"
                placeholder="Marks"
                onChange={(e) =>
                  submission.marks =
                    e.target.value
                }
                className="border p-3 rounded-lg"
              />

              <input
                type="text"
                placeholder="Feedback"
                onChange={(e) =>
                  submission.feedback =
                    e.target.value
                }
                className="border p-3 rounded-lg flex-1"
              />

              <button
                onClick={() =>
                  evaluateSubmission(
                    submission._id,
                    submission.marks,
                    submission.feedback
                  )
                }
                className="bg-black text-white px-6 rounded-lg"
              >
                Evaluate
              </button>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
};

export default ViewSubmissions;