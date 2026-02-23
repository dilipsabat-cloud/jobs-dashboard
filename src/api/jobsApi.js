import { jobsData } from "../data/jobsData";

export const fetchJobs = (status) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(jobsData[status]);
    }, 700);
  });
};