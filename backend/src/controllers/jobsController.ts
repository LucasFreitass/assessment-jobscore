import Job  from '../models/jobs'
import { JobProps } from '../routes/importJobScore';

export const saveJobs = async (jobsData: JobProps[]) => {
    const promises = jobsData.map((item) => {
        const newJob = new Job(item)
        return newJob.save();
    });
    await Promise.all(promises);
};

