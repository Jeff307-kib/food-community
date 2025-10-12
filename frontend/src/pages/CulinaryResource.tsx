import { useGetCulinaryResourcesQuery } from "@/api/apiSlice";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Download } from "lucide-react";

const CulinaryResource = () => {
  const { data, isLoading, isError } = useGetCulinaryResourcesQuery();
  const backendURL = "http://localhost/foodFusionCommunity/backend/public";

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-8 mt-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-64 rounded-xl w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load culinary resources.
      </p>
    );
  }

  const resources = data?.data || [];

  return (
    <div className="max-w-6xl mx-auto mt-10 space-y-16">
      <h2 className="text-4xl font-bold text-center mb-10">Culinary Resources</h2>

      {resources.map((resource, index) => {
        const isEven = index % 2 === 0;
        {console.log("Image URL:", backendURL + resource.image_url)}


        return (
          <div
            key={resource.id}
            className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 ${
              isEven ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Image */}
            <div className="md:w-1/2 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                // src="http://localhost/foodFusionCommunity/backend/public/uploads/resources/img/classic_french_omelette.webp"
                src={backendURL + resource.image_url}
                alt={resource.title}
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Content */}
            <div className="md:w-1/2 w-full flex flex-col gap-4">
              <h3 className="text-3xl font-bold">{resource.title}</h3>
              <p className="text-food line-clamp-5">{resource.content}</p>
              <Button
                variant="outline"
                className="w-max mt-2 flex items-center gap-2 cursor-pointer"
                onClick={() => window.open(backendURL + resource.file_url, "_blank")}
              >
                Download <Download className="w-5 h-5" />
              </Button>
            </div>
          </div>
          
        );
      })}
    </div>
  );
};

export default CulinaryResource;
