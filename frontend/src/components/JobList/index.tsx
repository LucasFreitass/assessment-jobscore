import { useEffect, useState } from "react";
import { JobItem } from "../JobItem/index" 
import { Container } from "./styles";
import { message } from "antd";
 
interface Job {
    title: string;
    description: string;
    apply_url: string;
    department: string;
    location: string;
    created_on: string;
}

export function JobList () {

    const [jobs, setJobs] = useState<Job[]>([]);

    useEffect(() => {
        const fetchData = async () => {

            try {
                const response =  await fetch('http://localhost:3333/')
                const data = await response.json()
                setJobs(data);                
            } catch (error) {
                message.error({content: "An unexpected error occurred", duration: 4});
            }
            }

        fetchData();

    }, []); 

    return (
        <Container>
        <h1>Job List</h1>

        <ul> 
            {jobs.map(job => {
                return <JobItem key={job.title} job={job} />
            } )}
         
        </ul>
    </Container>
    );
};