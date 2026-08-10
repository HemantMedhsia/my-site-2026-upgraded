import { PageShell } from "../Ui";
import EducationHeader from "../components/Education/EducationHeader";
import EducationBody from "../components/Education/EducationBody";

const Education: React.FC = () => {
    return (
        <PageShell gridOpacity={0.3}>
            <EducationHeader />
            <EducationBody />
        </PageShell>
    );
};


export default Education;
