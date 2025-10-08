import { useParams } from "react-router-dom";
import { useGetCulinaryResourceByIdQuery } from "@/api/apiSlice"; // you might need this endpoint
import { ArrowLeft, Download, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ResourceStep } from "@/types/cookbook";


const SingleCulinaryResource = () => {
  const { resourceId } = useParams();
  const { data, isLoading, isError } = useGetCulinaryResourceByIdQuery(resourceId!);

  if (isLoading) return <p>Loading...</p>;
  if (isError || !data) return <p>Failed to load resource.</p>;

  const resource = {
    ...data,
    steps: JSON.parse(data.data.steps) as ResourceStep[],
  };

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(resource, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${resource.data.title.replace(/\s/g, "_")}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: resource.data.title,
        text: "Check out this culinary resource!",
        url: window.location.href,
      });
    } else {
      alert("Sharing not supported in this browser.");
    }
  };

  return (
    <>
      {/* Go Back Button */}
      <button
        onClick={() => window.history.back()}
        className="items-center gap-2 text-gray-600 hover:text-gray-900 rounded-md bg-amber-100 p-2 absolute left-6 mt-6 md:flex hidden"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Go Back</span>
      </button>

      <div className="max-w-4xl mx-auto p-6 space-y-6">
        {/* Banner */}
        <div className="w-full h-64 rounded-lg overflow-hidden shadow-md relative">
          <img
            src={resource.data.banner_image}
            alt={resource.data.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mt-4">
          <Button variant="outline" className="flex items-center gap-2" onClick={handleShare}>
            <Share2 className="w-4 h-4" /> Share
          </Button>
          <Button variant="outline" className="flex items-center gap-2" onClick={handleDownload}>
            <Download className="w-4 h-4" /> Download
          </Button>
        </div>

        {/* Steps */}
        <div className="space-y-8 mt-6">
          {resource.steps.map((step, index) => (
            <section key={index} className="space-y-4">
              <h2 className="text-2xl font-semibold">{index + 1}. {step.title}</h2>
              <p className="text-gray-700 leading-relaxed">{step.text}</p>
              {step.image && (
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full rounded-lg shadow-sm"
                />
              )}
              {step.video && (
                <div className="aspect-video w-full">
                  <iframe
                    src={step.video}
                    title={step.title}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  ></iframe>
                </div>
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
};

export default SingleCulinaryResource;
