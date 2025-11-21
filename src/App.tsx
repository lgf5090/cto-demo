import { useState, useEffect, useCallback } from "react";
import "./index.css";
import { EmailEditor } from "@/components/EmailEditor";
import { EmailPreview } from "@/components/EmailPreview";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useDraft } from "@/hooks/useDraft";
import { useHistory } from "@/hooks/useHistory";
import type { EmailData } from "@/types/email";
import {
  Download,
  Send,
  Save,
  RotateCcw,
  RotateCw,
  Trash2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function App() {
  const [email, setEmail] = useState<EmailData>({
    id: `email_${Date.now()}`,
    subject: "",
    to: [],
    cc: [],
    bcc: [],
    body: "",
    html: "",
    timestamp: Date.now(),
  });

  const { drafts, currentDraft, saveDraft, loadDraft, deleteDraft, clearAll } =
    useDraft();

  const {
    current: emailHistory,
    push: pushHistory,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useHistory(email, 50);

  const [showDrafts, setShowDrafts] = useState(false);
  const [sendStatus, setSendStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [showAlert, setShowAlert] = useState(false);

  // Initialize with current draft if available
  useEffect(() => {
    if (currentDraft && !email.subject && email.to.length === 0) {
      setEmail(currentDraft);
    }
  }, []);

  // Update email from history
  useEffect(() => {
    if (emailHistory !== email) {
      setEmail(emailHistory);
    }
  }, [emailHistory]);

  const handleEmailChange = useCallback(
    (newEmail: EmailData) => {
      setEmail(newEmail);
      pushHistory(newEmail);
    },
    [pushHistory]
  );

  const handleSaveDraft = () => {
    saveDraft(email);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 2000);
  };

  const handleExportHTML = () => {
    const html = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${email.subject}</title>
    <style>
        body { font-family: Arial, sans-serif; }
        .email-container { max-width: 600px; margin: 0 auto; }
        .email-header { background: #f5f5f5; padding: 15px; border-bottom: 1px solid #ddd; }
        .email-body { padding: 20px; }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <p><strong>From:</strong> noreply@example.com</p>
            <p><strong>To:</strong> ${email.to.join(", ")}</p>
            ${email.cc.length > 0 ? `<p><strong>CC:</strong> ${email.cc.join(", ")}</p>` : ""}
            <p><strong>Subject:</strong> ${email.subject}</p>
        </div>
        <div class="email-body">
            ${email.html || `<pre>${email.body}</pre>`}
        </div>
    </div>
</body>
</html>`;

    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `email_${Date.now()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendEmail = async () => {
    if (!email.to.length) {
      alert("Please add at least one recipient");
      return;
    }

    setSendStatus("sending");

    // Simulate API call
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2;
      setSendStatus(isSuccess ? "success" : "error");

      setTimeout(() => {
        setSendStatus("idle");
      }, 3000);
    }, 1500);
  };

  const handleLoadDraft = (draftId: string) => {
    const draft = loadDraft(draftId);
    if (draft) {
      setEmail(draft);
      setShowDrafts(false);
    }
  };

  return (
    <div className="w-screen h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b bg-card px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">📧 Email Editor</h1>
            <p className="text-sm text-muted-foreground">
              shadcn/ui Email Demo with React + TypeScript
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={undo}
              disabled={!canUndo}
              title="Undo"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={redo}
              disabled={!canRedo}
              title="Redo"
            >
              <RotateCw className="h-4 w-4" />
            </Button>

            <div className="border-l px-2"></div>

            <Button
              variant="outline"
              size="sm"
              onClick={handleSaveDraft}
              title="Save Draft"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Draft
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDrafts(true)}
              title="View Drafts"
            >
              📋 Drafts ({drafts.length})
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportHTML}
              title="Export as HTML"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button
              onClick={handleSendEmail}
              disabled={sendStatus === "sending"}
              title="Send Email"
            >
              <Send className="h-4 w-4 mr-2" />
              {sendStatus === "sending"
                ? "Sending..."
                : sendStatus === "success"
                  ? "Sent ✓"
                  : "Send"}
            </Button>
          </div>
        </div>
      </header>

      {/* Alert Messages */}
      {showAlert && (
        <Alert className="mx-4 mt-3">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription>Draft saved successfully!</AlertDescription>
        </Alert>
      )}

      {sendStatus === "success" && (
        <Alert className="mx-4 mt-3">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertDescription>Email sent successfully! 🎉</AlertDescription>
        </Alert>
      )}

      {sendStatus === "error" && (
        <Alert variant="destructive" className="mx-4 mt-3">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Failed to send email. Please try again.</AlertDescription>
        </Alert>
      )}

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex">
        {/* Editor Panel */}
        <div className="w-1/2 overflow-hidden">
          <EmailEditor onEmailChange={handleEmailChange} email={email} />
        </div>

        {/* Preview Panel */}
        <div className="w-1/2 overflow-hidden">
          <EmailPreview email={email} />
        </div>
      </div>

      {/* Drafts Dialog */}
      <Dialog open={showDrafts} onOpenChange={setShowDrafts}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Saved Drafts</DialogTitle>
            <DialogDescription>
              Load or delete your saved email drafts
            </DialogDescription>
          </DialogHeader>

          {drafts.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">
              No drafts saved yet
            </p>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {drafts.map((draft) => (
                <div
                  key={draft.id}
                  className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted transition-colors"
                >
                  <div className="flex-1 cursor-pointer min-w-0">
                    <p className="font-semibold truncate">
                      {draft.subject || "(No subject)"}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      To: {draft.to.join(", ") || "No recipients"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(draft.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4 flex-shrink-0">
                    <Button
                      size="sm"
                      onClick={() => handleLoadDraft(draft.id)}
                    >
                      Load
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteDraft(draft.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {drafts.length > 0 && (
                <div className="pt-4 border-t">
                  <Button
                    variant="outline"
                    className="w-full text-destructive hover:text-destructive"
                    onClick={clearAll}
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Clear All Drafts
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
