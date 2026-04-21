import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { APPLICANT_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { toast } from "sonner";
import Navbar from "./shared/Navbar";
import { motion } from "framer-motion";

const JobDescription = () => {
  const dispatch = useDispatch();
  const { singleJob } = useSelector((state) => state.job);
  const { user } = useSelector((state) => state.auth);

  const { id: jobId } = useParams();
  const [isApplied, setIsApplied] = useState(false);

  // ✅ Apply Job
  const applyJobHandler = async () => {
    try {
      const response = await axios.post(
        `${APPLICANT_API_END_POINT}/apply/${jobId}`,
        {},
        { withCredentials: true }
      );

      if (response.data.success) {
        setIsApplied(true);

        // update redux state
        const updatedJob = {
          ...singleJob,
          applications: [
            ...singleJob.applications,
            { applicant: user?._id },
          ],
        };

        dispatch(setSingleJob(updatedJob));
        toast.success(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  // ✅ Fetch Job
  useEffect(() => {
    const fetchJob = async () => {
      try {
        const res = await axios.get(
          `${JOB_API_END_POINT}/get/${jobId}`,
          { withCredentials: true }
        );

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));

          const alreadyApplied = res.data.job.applications.some(
            (app) => app.applicant === user?._id
          );

          setIsApplied(alreadyApplied);
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchJob();
  }, [jobId, dispatch, user?._id]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12"
      >
        {/* 🔹 Header */}
        <div className="bg-white p-5 sm:p-8 rounded-xl sm:rounded-2xl shadow-lg border mb-6 sm:mb-10">
          <div className="flex flex-col sm:flex-row justify-between gap-5">
            
            {/* LEFT */}
            <div>
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                {singleJob?.title}
              </h1>

              <div className="flex flex-wrap gap-2 sm:gap-3 mt-3 sm:mt-4">
                <Badge className="bg-blue-50 text-blue-700 text-xs sm:text-sm">
                  {singleJob?.position} Positions
                </Badge>

                <Badge className="bg-red-50 text-red-700 text-xs sm:text-sm">
                  {singleJob?.jobType}
                </Badge>

                <Badge className="bg-purple-50 text-purple-700 text-xs sm:text-sm">
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            {/* BUTTON */}
            <Button
              disabled={isApplied}
              onClick={!isApplied ? applyJobHandler : undefined}
              className={`w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-2.5 text-sm sm:text-base md:text-lg rounded-lg transition-all duration-300 ${
                isApplied
                  ? "bg-gray-300 text-gray-700 cursor-not-allowed"
                  : "bg-purple-600 hover:bg-purple-700 text-white shadow-md"
              }`}
            >
              {isApplied ? "Applied" : "Apply Now"}
            </Button>
          </div>
        </div>

        {/* 🔹 Job Details */}
        <div className="bg-white p-5 sm:p-8 rounded-xl sm:rounded-2xl shadow-md border">
          <h2 className="text-lg sm:text-xl font-semibold border-b pb-3 sm:pb-4 mb-4 sm:mb-6">
            Job Details
          </h2>

          <div className="space-y-4 text-gray-800 text-sm sm:text-base">
            
            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:w-32">Role:</span>
              <span>{singleJob?.title}</span>
            </div>

            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:w-32">Location:</span>
              <span>{singleJob?.location}</span>
            </div>

            <div>
              <span className="font-bold">Description:</span>
              <p className="text-gray-700 mt-1 leading-relaxed text-justify">
                {singleJob?.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:w-32">Experience:</span>
              <span>{singleJob?.experience} yrs</span>
            </div>

            <div className="flex flex-col sm:flex-row">
              <span className="font-bold sm:w-32">Salary:</span>
              <span>{singleJob?.salary} LPA</span>
            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JobDescription;

