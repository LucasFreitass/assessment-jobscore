import express from 'express';
import { jobscoreApi }  from './jobscoreApi';

const app = express();

app.use(express.json());
app.listen(3333);

interface JobProps {
  title: string;
  description: string;
  apply_url: string; 
  department: string;
  location: string;
  created_on: string;
}

interface JobsProps {
  jobs: JobProps[];
}

app.get("/jobscore", async (request, response) => {
    try {
        const jobscoreApiResponse  = await jobscoreApi.get<JobsProps>("");         
       
        const { data: {jobs} }  = jobscoreApiResponse;

        const filteredData = jobs.map(({title, description, apply_url, department, location, created_on
}) => ({
          title, description, apply_url, department, location, created_on
        }))
        console.log(jobscoreApiResponse)
       response.json(filteredData);

    } catch (error: any) {
        response.json({ error: error.message });
    }
})

