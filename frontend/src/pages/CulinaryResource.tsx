import { useGetCulinaryResourcesQuery } from "@/api/apiSlice";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "react-router-dom";
import type { ResourceStep } from "@/types/cookbook";

const CulinaryResource = () => {
  const { data, isLoading, isError, error } = useGetCulinaryResourcesQuery();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-4 mt-6">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-40 rounded-lg w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    console.error(error);
    return (
      <p className="text-center mt-10 text-red-500">
        Failed to load culinary resources.
      </p>
    );
  }

  const resources = data?.data || [];

  return (
    <div className="max-w-5xl mx-auto mt-6 space-y-16">
      {resources.map((resource, index) => {
        const isEven = index % 2 === 0;

        // Parse steps JSON
        let stepsTextPreview = "";
        try {
          const steps = JSON.parse(resource.steps);
          stepsTextPreview = steps
            .map((step: ResourceStep) => step.text)
            .join(" ");
        } catch (err) {
          console.error("Failed to parse steps for resource", err);
        }

        const previewText =
          stepsTextPreview.length > 350
            ? stepsTextPreview.substring(0, 350) + "..."
            : stepsTextPreview;

        return (
          <div
            key={resource.id}
            className={`flex flex-col md:flex-row items-center gap-6 ${
              isEven ? "md:flex-row" : "md:flex-row-reverse"
            }`}
          >
            {/* Banner Image */}
            <img
              src={resource.banner_image}
              alt={resource.title}
              className="w-full md:w-1/2 h-64 object-cover rounded-lg shadow-md"
            />

            {/* Content */}
            <div className="md:w-1/2 flex flex-col gap-4">
              <h2 className="text-2xl font-bold">{resource.title}</h2>
              <p className="text-gray-700 line-clamp-5">{previewText}</p>
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">
                  {format(new Date(resource.published_at), "MMM d, yyyy")}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                  onClick={() => navigate(`/culinaryResource/${resource.id}`)}
                >
                  Read More <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CulinaryResource;
