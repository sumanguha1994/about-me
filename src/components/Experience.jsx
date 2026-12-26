import jobs from "../data/jobs";

function Experience() {
    return (
        <section id="experience">
            <div class="container">
                <p class="section-label">Experience</p>
                <h2 class="section-title">Where I've worked</h2>

                <ol class="timeline">
                    {jobs.map((job) => {
                        return (
                            <li key={job.companyName} class="job">
                                <div class="job-head">
                                    <h3 class="job-title">{job.jobTitle} · <span class="job-company">{job.companyName}</span></h3>
                                    <span class="job-date">{job.jobDate}</span>
                                </div>
                                <ul>
                                    {job.Descriptions.map((des)=> {
                                        return (
                                            <li key={des.key}>{des.info}</li>
                                        )
                                    })}
                                </ul>
                            </li>
                        )
                    })}
                </ol>
            </div>
        </section>
    )
}

export default Experience