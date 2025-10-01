import { Skeleton } from "@/components/ui/skeleton";

const RecipeSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col">
      {/* Image Skeleton */}
      <div className="relative h-56 w-full">
        <Skeleton className="w-full h-full" />
        <div className="absolute top-2 right-2">
          <Skeleton className="w-6 h-6 rounded-full" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title */}
        <Skeleton className="h-5 w-3/4 rounded" />

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mt-2">
          <Skeleton className="h-4 w-12 rounded-full" />
          <Skeleton className="h-4 w-14 rounded-full" />
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 mt-3">
          <Skeleton className="h-4 w-10" />
          <Skeleton className="h-4 w-16" />
          <Skeleton className="h-4 w-20" />
        </div>

        {/* Description */}
        <Skeleton className="mt-2 h-4 w-full" />
        <Skeleton className="mt-1 h-4 w-5/6" />

        {/* Author Info */}
        <div className="flex items-center mt-4 gap-2">
          <Skeleton className="h-10 w-10 rounded-full" />
          <div className="flex flex-col space-y-1">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-3 w-16" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeSkeleton;
