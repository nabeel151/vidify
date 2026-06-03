import { FileText, Headset, PlayCircle, ArrowRight } from "lucide-react";

export default function InfoItem({ title, description, icon }) {
    const icons = {
        doc: <FileText className="w-5 h-5 text-green-600" />,
        support: <Headset className="w-5 h-5 text-yellow-600" />,
        video: <PlayCircle className="w-5 h-5 text-purple-600" />,
    };

    return (
        <div className="flex items-center justify-between p-4 bg-white rounded-lg  hover:shadow-sm transition">
            {/* Left side */}
            <div className="flex items-start gap-3">
                {/* Icon box */}
                <div className="w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full">
                    {icons[icon]}
                </div>

                {/* Text */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-800">{title}</h3>
                    <p className="text-xs text-gray-500">{description}</p>
                </div>
            </div>

            {/* Right arrow */}
           <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full hover:scale-105 transition">
  <ArrowRight className="w-5 h-5 text-gray-500" />
</div>
        </div>
    );
}