import BioLayout from '@/components/bio-layout';
import { resumeData } from '@/lib/resume-data';

export default function Home() {
  return <BioLayout resumeData={resumeData} />;
}
