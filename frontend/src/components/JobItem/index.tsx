import { Container} from "./styles";

interface JobItemProps {
    job: {
        title: string;
        description: string;
        apply_url: string;
        department: string;
        location: string;
        created_on: string;
    }
}

export function JobItem (props: JobItemProps) {
    return (
        <Container>
        <li>
            <strong>{props.job.title}</strong>
            <p  dangerouslySetInnerHTML={{__html: props.job.description}}></p> 
            <b><p>{props.job.department}</p></b>
            <b><p>{props.job.location}</p></b>
            <b><p>{props.job.created_on}</p></b>
            <a href={props.job.apply_url}>
                        Apply Job
            </a>
        </li>
        </Container>
    )
}