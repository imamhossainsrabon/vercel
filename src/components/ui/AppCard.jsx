import Image from "next/image";
import Link from "next/link";
import { FaDownload, FaStar } from "react-icons/fa";

const AppCard = ({ app }) => {
  return (
    <Link href={`/apps/${app.id}`}>
      <Image className="rounded-lg" src={app.image} alt={app.description} />
      <h2 className="my-4 text-[#001931] text-xl font-medium">{app.title}</h2>
      <div className="flex justify-between items-center">
        <span className="bg-[#F1F5E8] text-[#00D390] font-medium px-2.5 py-1.5 gap-1 flex items-center rounded-lg">
          <FaDownload /> {app.downloads}
        </span>
        <span className="bg-[#FFF0E1] text-[#FF8811] font-medium px-2.5 py-1.5 gap-1 flex items-center rounded-lg">
          <FaStar className="text-" /> {app.ratingAvg}
        </span>
      </div>
    </Link>
  );
};

export default AppCard;
