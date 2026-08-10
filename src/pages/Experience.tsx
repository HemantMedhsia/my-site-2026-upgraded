import { PageShell } from "../Ui";
import ExperienceBody from "../components/Experience/ExperienceBody";
import ExperienceHeader from "../components/Experience/ExperienceHeader";


export const Experience: React.FC = () => {
    return (
        <PageShell gridOpacity={0.3}>
            <ExperienceHeader />
            <ExperienceBody />
        </PageShell>
    );
};


export default Experience;
