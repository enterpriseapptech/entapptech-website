import Image from "next/image";

// Define the props interface
interface TeamSolutionCardProps {
  image?: string;
  name: string;
  role: string;
}

const TeamSolutionCard: React.FC<TeamSolutionCardProps> = ({
  image,
  name,
  role,
}) => {
  const imageSrc = image || "/images/image.png";

  return (
    <div className="font-montserrat">
      <Image
        src={imageSrc}
        alt={name}
        width={600}
        height={600}
        className="w-full h-[250px] md:h-[360px] object-cover object-top"
      />
      <div className="py-4 flex items-end   gap-5">
        <div className=" ">
          <h3 className="text-black text-[14px] md:text-[24px] font-medium mb-2">
            {name}
          </h3>
          <p className="text-divider-300 md:text-[16px] text-[12px] font-openSans">
            {role}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeamSolutionCard;
