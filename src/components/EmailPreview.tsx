import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { EmailData } from "@/types/email";
import { Smartphone, Monitor } from "lucide-react";

interface EmailPreviewProps {
  email: EmailData;
}

export function EmailPreview({ email }: EmailPreviewProps) {
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [activeTab, setActiveTab] = useState<"preview" | "html">("preview");

  const getPreviewDimensions = () => {
    if (previewMode === "mobile") {
      return { width: "375px", height: "667px" };
    }
    return { width: "100%", height: "100%" };
  };

  const dimensions = getPreviewDimensions();

  return (
    <div className="w-full h-full bg-card flex flex-col">
      {/* Header with controls */}
      <div className="border-b p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Preview</h3>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={previewMode === "desktop" ? "default" : "outline"}
              onClick={() => setPreviewMode("desktop")}
              className="gap-2"
            >
              <Monitor className="h-4 w-4" />
              Desktop
            </Button>
            <Button
              size="sm"
              variant={previewMode === "mobile" ? "default" : "outline"}
              onClick={() => setPreviewMode("mobile")}
              className="gap-2"
            >
              <Smartphone className="h-4 w-4" />
              Mobile
            </Button>
          </div>
        </div>

        {/* Tab Selection */}
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as "preview" | "html")}>
          <TabsList className="w-full">
            <TabsTrigger value="preview" className="flex-1">
              Preview
            </TabsTrigger>
            <TabsTrigger value="html" className="flex-1">
              HTML
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-muted">
        {activeTab === "preview" ? (
          <div className="flex justify-center">
            <div
              style={{
                width: dimensions.width,
                height: dimensions.height,
                maxHeight: "100%",
              }}
              className="bg-white border border-border rounded-lg shadow-sm overflow-hidden flex flex-col"
            >
              {/* Email Header */}
              <div className="bg-gray-50 border-b p-3 text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="font-semibold">From:</span>
                  <span className="text-muted-foreground">noreply@example.com</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">To:</span>
                  <span className="text-muted-foreground">
                    {email.to.length > 0 ? email.to.join(", ") : "No recipients"}
                  </span>
                </div>
                {email.cc.length > 0 && (
                  <div className="flex justify-between">
                    <span className="font-semibold">CC:</span>
                    <span className="text-muted-foreground">{email.cc.join(", ")}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-semibold">Subject:</span>
                  <span className="text-muted-foreground">{email.subject || "(No subject)"}</span>
                </div>
              </div>

              {/* Email Body */}
              <div className="flex-1 overflow-auto p-4 bg-white">
                {email.html ? (
                  <div
                    dangerouslySetInnerHTML={{ __html: email.html }}
                    className="prose prose-sm max-w-none"
                  />
                ) : (
                  <p className="text-muted-foreground">
                    {email.body || "No content"}
                  </p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg p-4 font-mono text-sm overflow-x-auto border border-border">
            <pre className="whitespace-pre-wrap word-wrap break-words">
              {email.html || email.body}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
