import Jobs  from '../models/jobs'

export async function addJobs(){
    const newJobs = await new Jobs({title: "Testing Title", description: "Testing Description",
apply_url: "Testing Apply URL", department: "Testing Department", location: "Testing Location",
created_on: "Testing Created On"}).save
}


