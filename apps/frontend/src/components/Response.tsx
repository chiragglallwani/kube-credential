import { ResponseType } from "@/types/types";
import { CheckCircle, XCircle } from "lucide-react";

export const Response = ({ output }: { output: ResponseType }) => {
  return (
    <div className="mt-6 rounded-lg border p-4">
      <div
        className={`flex items-start gap-3 ${output.success ? "text-green-700" : "text-red-700"}`}
      >
        {output.success ? (
          <CheckCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
        ) : (
          <XCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
        )}
        <div className="flex-1">
          <h3 className="font-semibold text-sm">{output.message}</h3>

          {output.credential && (
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="font-medium">Issued By:</span>
                <span>{output.credential.issuedBy}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Issued At:</span>
                <span>{output.credential.issuedAt}</span>
              </div>
            </div>
          )}

          {output.error && (
            <div className="mt-2 text-xs text-red-600">
              <span className="font-medium">Error:</span> {output.error}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
